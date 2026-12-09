
from django.db import models


class Service(models.Model):

    title = models.CharField(
        max_length=255,
        verbose_name="Titre du service",
    )

    slug = models.SlugField(
        unique=True,
        verbose_name="URL du service",
    )

    description = models.TextField(
        verbose_name="Description",
    )

    image = models.ImageField(
        upload_to="services/",
        blank=True,
        null=True,
        verbose_name="Image du service",
    )

    is_active = models.BooleanField(
        default=True,
        verbose_name="Service actif",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="Date de création",
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name="Dernière modification",
    )

    class Meta:
        verbose_name = "Service"
        verbose_name_plural = "Services"
        ordering = ["-created_at"]

    def __str__(self):
        return self.title
