from django.utils import timezone
from rest_framework import serializers

from .models import Publication


class PublicationSerializer(serializers.ModelSerializer):
    description = serializers.CharField(source="content")
    image = serializers.SerializerMethodField()
    image_upload = serializers.ImageField(
        source="image",
        write_only=True,
        required=False,
    )
    date = serializers.DateTimeField(source="display_date", read_only=True)
    is_scheduled = serializers.SerializerMethodField()

    class Meta:
        model = Publication
        fields = (
            "id",
            "title",
            "description",
            "image",
            "image_upload",
            "image_url",
            "date",
            "published_at",
            "is_published",
            "is_scheduled",
            "kind",
            "channel",
        )
        read_only_fields = ("id", "date", "is_published", "is_scheduled")

    def validate_image_upload(self, image):
        if image.size > 5 * 1024 * 1024:
            raise serializers.ValidationError("L'image ne peut pas dépasser 5 Mo.")
        return image

    def get_image(self, publication):
        if publication.image:
            request = self.context.get("request")
            image_url = publication.image.url
            return request.build_absolute_uri(image_url) if request else image_url
        return publication.image_url

    def get_is_scheduled(self, publication):
        return bool(
            publication.is_published
            and publication.published_at
            and publication.published_at > timezone.now()
        )


class ImportedPublicationSerializer(serializers.Serializer):
    id = serializers.CharField(max_length=200)
    title = serializers.CharField(max_length=255)
    description = serializers.CharField(allow_blank=True)
    image = serializers.CharField(allow_blank=True, required=False, max_length=2048)
    date = serializers.CharField(allow_blank=True, required=False, max_length=100)
    kind = serializers.ChoiceField(choices=Publication.Kind.choices)
    channel = serializers.CharField(allow_blank=True, required=False, max_length=255)