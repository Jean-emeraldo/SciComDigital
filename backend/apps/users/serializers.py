from django.conf import settings
from django.contrib.auth import get_user_model
from rest_framework import serializers
from rest_framework.exceptions import AuthenticationFailed
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


class AdminTokenObtainPairSerializer(TokenObtainPairSerializer):
    email = serializers.EmailField()

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields.pop(self.username_field, None)

    def validate(self, attrs):
        allowed_email = settings.ADMIN_LOGIN_EMAIL
        if not allowed_email or attrs["email"].strip().lower() != allowed_email:
            raise AuthenticationFailed("Adresse e-mail ou mot de passe invalide.")

        user_model = get_user_model()
        user = user_model.objects.filter(email__iexact=allowed_email).first()
        if user is None:
            raise AuthenticationFailed("Adresse e-mail ou mot de passe invalide.")

        data = super().validate(
            {
                self.username_field: user.get_username(),
                "password": attrs["password"],
            }
        )
        if not self.user.is_active or not self.user.is_staff:
            raise AuthenticationFailed(
                "Seuls les comptes administrateurs peuvent accéder à cet espace."
            )
        data["user"] = {
            "id": self.user.pk,
            "email": self.user.email,
            "name": self.user.get_full_name() or self.user.get_username(),
        }
        return data