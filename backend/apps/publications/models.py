
from django.db import models
from django.conf import settings
from django.utils import timezone


class Publication(models.Model):
    class Kind(models.TextChoices):
        NEWS = "Actualité", "Actualité"
        CAMPAIGN = "Campagne", "Campagne"
        TREATMENT = "Traitement scientifique", "Traitement scientifique"
        SOCIAL = "Réseaux sociaux", "Réseaux sociaux"
        ANNOUNCEMENT = "Annonce", "Annonce"

    title = models.CharField(
        max_length=255,
        verbose_name="Titre de la publication",
    )

    slug = models.SlugField(
        unique=True,
        verbose_name="URL de la publication",
    )

    content = models.TextField(
        verbose_name="Contenu",
    )

    kind = models.CharField(
        max_length=40,
        choices=Kind.choices,
        default=Kind.NEWS,
        verbose_name="Type",
    )

    channel = models.CharField(max_length=255, blank=True, default="")

    image_url = models.URLField(max_length=2048, blank=True, default="")

    image = models.ImageField(
        upload_to="publications/",
        blank=True,
        null=True,
        verbose_name="Image",
    )

    is_published = models.BooleanField(
        default=False,
        verbose_name="Publié",
    )

    published_at = models.DateTimeField(
        blank=True,
        null=True,
        verbose_name="Date de publication",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="Date de création",
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name="Dernière modification",
    )

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="publications",
    )

    external_id = models.CharField(
        max_length=255,
        null=True,
        blank=True,
        unique=True,
    )

    class Meta:
        verbose_name = "Publication"
        verbose_name_plural = "Publications"
        ordering = ["-created_at"]

    def __str__(self):
        return self.title

    @property
    def description(self):
        return self.content

    @property
    def display_date(self):
        return self.published_at or self.created_at or timezone.now()
