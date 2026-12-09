from getpass import getpass

from django.conf import settings
from django.contrib.auth import get_user_model, password_validation
from django.core.exceptions import ValidationError
from django.core.management.base import BaseCommand, CommandError
from django.core.validators import validate_email
from django.db import transaction


class Command(BaseCommand):
    help = "Configure les identifiants d'un compte administrateur existant."

    def handle(self, *args, **options):
        user_model = get_user_model()
        administrators = list(
            user_model._default_manager.filter(
                is_active=True,
                is_staff=True,
            ).order_by("pk")[:2]
        )
        if len(administrators) != 1:
            raise CommandError(
                "La base doit contenir exactement un compte administrateur actif "
                "pour utiliser cette commande."
            )

        user = administrators[0]
        email = settings.ADMIN_LOGIN_EMAIL
        if not email:
            raise CommandError(
                "Définissez ADMIN_LOGIN_EMAIL dans backend/.env avant de lancer "
                "cette commande."
            )
        try:
            validate_email(email)
        except ValidationError as error:
            raise CommandError(
                "ADMIN_LOGIN_EMAIL dans backend/.env n'est pas une adresse valide."
            ) from error

        if (
            user_model._default_manager.filter(email__iexact=email)
            .exclude(pk=user.pk)
            .exists()
        ):
            raise CommandError(
                "Cette adresse e-mail est déjà associée à un autre compte."
            )

        password = getpass("Nouveau mot de passe (saisie masquée) : ")
        confirmation = getpass("Confirmez le mot de passe : ")
        if not password or password != confirmation:
            raise CommandError(
                "Les mots de passe sont vides ou ne correspondent pas."
            )

        user.email = email
        try:
            password_validation.validate_password(password, user=user)
        except ValidationError as error:
            messages = "; ".join(error.messages)
            raise CommandError(
                f"Le mot de passe ne respecte pas les règles de sécurité : {messages}"
            ) from error

        user.set_password(password)
        with transaction.atomic():
            user.save(update_fields=["email", "password"])

        self.stdout.write(
            self.style.SUCCESS("Le compte administrateur a été configuré.")
        )
