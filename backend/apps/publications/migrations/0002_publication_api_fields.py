import django.conf
import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("publications", "0001_initial"),
        migrations.swappable_dependency(django.conf.settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.AddField(
            model_name="publication",
            name="kind",
            field=models.CharField(
                choices=[
                    ("Actualité", "Actualité"),
                    ("Campagne", "Campagne"),
                    ("Traitement scientifique", "Traitement scientifique"),
                    ("Réseaux sociaux", "Réseaux sociaux"),
                    ("Annonce", "Annonce"),
                ],
                default="Actualité",
                max_length=40,
                verbose_name="Type",
            ),
        ),
        migrations.AddField(
            model_name="publication",
            name="channel",
            field=models.CharField(blank=True, default="", max_length=255),
        ),
        migrations.AddField(
            model_name="publication",
            name="image_url",
            field=models.URLField(blank=True, default="", max_length=2048),
        ),
        migrations.AddField(
            model_name="publication",
            name="created_by",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="publications",
                to=django.conf.settings.AUTH_USER_MODEL,
            ),
        ),
        migrations.AddField(
            model_name="publication",
            name="external_id",
            field=models.CharField(blank=True, max_length=255, null=True, unique=True),
        ),
    ]
