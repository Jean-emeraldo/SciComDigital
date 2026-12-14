from django.conf import settings
from rest_framework.permissions import BasePermission


def is_configured_admin(user):
    allowed_email = settings.ADMIN_LOGIN_EMAIL
    return bool(
        allowed_email
        and user
        and user.is_authenticated
        and user.is_active
        and user.is_staff
        and user.email
        and user.email.strip().casefold() == allowed_email.casefold()
    )


class IsConfiguredAdmin(BasePermission):
    message = "Seul le compte administrateur configuré peut accéder à cet espace."

    def has_permission(self, request, view):
        return is_configured_admin(request.user)
