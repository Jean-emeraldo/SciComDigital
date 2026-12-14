from django.apps import AppConfig
from django.contrib.admin.apps import AdminConfig


class UsersConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "apps.users"


class RestrictedAdminConfig(AdminConfig):
    default_site = "apps.users.admin.RestrictedAdminSite"
