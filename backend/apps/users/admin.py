from django.contrib.admin import AdminSite
from django.contrib.admin.forms import AdminAuthenticationForm
from django.core.exceptions import ValidationError

from .permissions import is_configured_admin


class ConfiguredAdminAuthenticationForm(AdminAuthenticationForm):
    def confirm_login_allowed(self, user):
        super().confirm_login_allowed(user)
        if not is_configured_admin(user):
            raise ValidationError(
                "Seul le compte administrateur configuré peut se connecter.",
                code="invalid_login",
            )


class RestrictedAdminSite(AdminSite):
    login_form = ConfiguredAdminAuthenticationForm

    def has_permission(self, request):
        return is_configured_admin(request.user)
