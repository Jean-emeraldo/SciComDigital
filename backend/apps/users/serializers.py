from django.conf import settings
from django.contrib.auth import get_user_model
from rest_framework import serializers
from rest_framework.exceptions import AuthenticationFailed
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.serializers import (
    TokenObtainPairSerializer,
    TokenRefreshSerializer,
)
from rest_framework_simplejwt.settings import api_settings

from .permissions import is_configured_admin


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


class AdminTokenRefreshSerializer(TokenRefreshSerializer):
    def validate(self, attrs):
        try:
            refresh = self.token_class(attrs["refresh"])
        except TokenError as error:
            raise AuthenticationFailed(
                "Le jeton de renouvellement est invalide."
            ) from error

        user_id = refresh.payload.get(api_settings.USER_ID_CLAIM)
        user_model = get_user_model()
        user = user_model._default_manager.filter(
            **{api_settings.USER_ID_FIELD: user_id}
        ).first()
        if not is_configured_admin(user):
            raise AuthenticationFailed("Le jeton de renouvellement est invalide.")

        return super().validate(attrs)
