from django.core.management.color import no_style
from django.db import migrations


def migrate_legacy_publications(apps, schema_editor):
    database = schema_editor.connection.alias
    table_names = schema_editor.connection.introspection.table_names()
    LegacyPublication = apps.get_model("services", "Publication")
    Publication = apps.get_model("publications", "Publication")

    if LegacyPublication._meta.db_table not in table_names:
        return

    batch = []
    migrated_any = False

    for legacy in LegacyPublication.objects.using(database).order_by("pk").iterator(
        chunk_size=500
    ):
        batch.append(
            Publication(
                pk=legacy.pk,
                title=legacy.title,
                slug=legacy.slug,
                content=legacy.content,
                kind="Actualité",
                channel="",
                image_url="",
                image=legacy.image.name if legacy.image else "",
                is_published=legacy.is_published,
                published_at=legacy.published_at,
                created_at=legacy.created_at,
                updated_at=legacy.updated_at,
                created_by_id=None,
                external_id=None,
            )
        )

        if len(batch) == 500:
            Publication.objects.using(database).bulk_create(batch, batch_size=500)
            batch.clear()
            migrated_any = True

    if batch:
        Publication.objects.using(database).bulk_create(batch, batch_size=500)
        migrated_any = True

    if migrated_any:
        for statement in schema_editor.connection.ops.sequence_reset_sql(
            no_style(), [Publication]
        ):
            schema_editor.execute(statement)


class Migration(migrations.Migration):
    dependencies = [
        ("publications", "0002_publication_api_fields"),
        ("services", "0002_publication_delete_service"),
    ]

    operations = [
        migrations.RunPython(
            migrate_legacy_publications,
            migrations.RunPython.noop,
        ),
    ]
