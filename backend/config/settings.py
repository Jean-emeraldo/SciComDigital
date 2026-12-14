
"""
Django settings for SciComDigital project.

Stack:
- Django 6.1.4
- React + Vite
- Django REST Framework
- PostgreSQL
- Vercel deployment
"""

import os
from pathlib import Path
from datetime import timedelta
from urllib.parse import parse_qs, unquote, urlsplit

from django.core.exceptions import ImproperlyConfigured
from dotenv import load_dotenv


# ============================================================
# BASE DIRECTORY
# ============================================================

BASE_DIR = Path(__file__).resolve().parent.parent

# Load environment variables from backend/.env
load_dotenv(BASE_DIR / ".env")


# ============================================================
# ENVIRONMENT HELPERS
# ============================================================

def env_bool(name, default=False):
    value = os.getenv(name)

    if value is None:
        return default

    return value.strip().lower() in ("true", "1", "yes", "on")


def env_list(name, default=""):
    return [
        item.strip()
        for item in os.getenv(name, default).split(",")
        if item.strip()
    ]


def normalize_host(host):
    return (
        host.strip()
        .removeprefix("https://")
        .removeprefix("http://")
        .rstrip("/")
    )


# ============================================================
# ENVIRONMENT
# ============================================================

IS_VERCEL = env_bool("VERCEL", False)

DEBUG = env_bool("DJANGO_DEBUG", default=not IS_VERCEL)

ADMIN_LOGIN_EMAIL = os.getenv("ADMIN_LOGIN_EMAIL", "").strip().lower()


# ============================================================
# SECURITY
# ============================================================

SECRET_KEY = os.getenv("DJANGO_SECRET_KEY", "").strip()

if not SECRET_KEY:

    if DEBUG:
        SECRET_KEY = "django-insecure-local-development-only"

    else:
        raise ImproperlyConfigured(
            "DJANGO_SECRET_KEY must be configured "
            "in Vercel Environment Variables."
        )


# ============================================================
# ALLOWED HOSTS
# ============================================================

ALLOWED_HOSTS = env_list(
    "DJANGO_ALLOWED_HOSTS",
    "localhost,127.0.0.1",
)

for variable in (
    "VERCEL_URL",
    "VERCEL_PROJECT_PRODUCTION_URL",
    "VERCEL_BRANCH_URL",
):

    host = os.getenv(variable)

    if host:
        host = normalize_host(host)

        if host not in ALLOWED_HOSTS:
            ALLOWED_HOSTS.append(host)


# ============================================================
# APPLICATIONS
# ============================================================

INSTALLED_APPS = [

    # Django applications
    "apps.users.apps.RestrictedAdminConfig",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",

    # Third-party applications
    "rest_framework",
    "corsheaders",

    # SciComDigital applications
    "apps.users.apps.UsersConfig",
    "apps.publications.apps.PublicationsConfig",
    "apps.services.apps.ServicesConfig",
    "apps.announcements.apps.AnnouncementsConfig",
    "apps.campaigns.apps.CampaignsConfig",
    "apps.social_networks.apps.SocialNetworksConfig",
    "apps.treatments.apps.TreatmentsConfig",
    "apps.settings_app.apps.SettingsAppConfig",
]


# ============================================================
# MIDDLEWARE
# ============================================================

MIDDLEWARE = [

    "django.middleware.security.SecurityMiddleware",

    "corsheaders.middleware.CorsMiddleware",

    "django.contrib.sessions.middleware.SessionMiddleware",

    "django.middleware.common.CommonMiddleware",

    "django.middleware.csrf.CsrfViewMiddleware",

    "django.contrib.auth.middleware.AuthenticationMiddleware",

    "django.contrib.messages.middleware.MessageMiddleware",

    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]


# ============================================================
# URL CONFIGURATION
# ============================================================

ROOT_URLCONF = "config.urls"

WSGI_APPLICATION = "config.wsgi.application"

ASGI_APPLICATION = "config.asgi.application"


# ============================================================
# TEMPLATES
# ============================================================

TEMPLATES = [

    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",

        "DIRS": [],

        "APP_DIRS": True,

        "OPTIONS": {

            "context_processors": [

                "django.template.context_processors.request",

                "django.contrib.auth.context_processors.auth",

                "django.contrib.messages.context_processors.messages",

            ],

        },

    },

]


# ============================================================
# DATABASE CONFIGURATION
# PostgreSQL production / SQLite development
# ============================================================

DATABASE_URL = os.getenv("DATABASE_URL", "").strip()

if IS_VERCEL and not DATABASE_URL:
    raise ImproperlyConfigured(
        "DATABASE_URL must be configured in Vercel Environment Variables."
    )

if DATABASE_URL:

    try:
        parsed_database_url = urlsplit(DATABASE_URL)
        database_host = parsed_database_url.hostname
        database_port = parsed_database_url.port or 5432
    except ValueError as error:
        raise ImproperlyConfigured(
            "DATABASE_URL must be a valid PostgreSQL connection URL."
        ) from error

    if parsed_database_url.scheme not in ("postgres", "postgresql"):
        raise ImproperlyConfigured(
            "DATABASE_URL must use postgres:// or postgresql://"
        )

    database_name = unquote(
        parsed_database_url.path.lstrip("/")
    )

    if not database_name or not database_host:
        raise ImproperlyConfigured(
            "DATABASE_URL must contain a database host and name."
        )

    database_query = parse_qs(parsed_database_url.query)

    sslmode = database_query.get(
        "sslmode",
        [
            os.getenv(
                "DB_SSLMODE",
                "require" if IS_VERCEL else "prefer",
            )
        ],
    )[0]

    DATABASES = {

        "default": {

            "ENGINE": "django.db.backends.postgresql",

            "NAME": database_name,

            "USER": unquote(parsed_database_url.username or ""),

            "PASSWORD": unquote(parsed_database_url.password or ""),

            "HOST": database_host,

            "PORT": database_port,

            "OPTIONS": {
                "sslmode": sslmode,
            },

            "CONN_MAX_AGE": int(
                os.getenv(
                    "DB_CONN_MAX_AGE",
                    "0" if IS_VERCEL else "60",
                )
            ),

        }

    }

elif os.getenv("DB_NAME"):

    DATABASES = {

        "default": {

            "ENGINE": os.getenv(
                "DB_ENGINE",
                "django.db.backends.postgresql",
            ),

            "NAME": os.getenv("DB_NAME"),

            "USER": os.getenv("DB_USER", ""),

            "PASSWORD": os.getenv("DB_PASSWORD", ""),

            "HOST": os.getenv("DB_HOST", "localhost"),

            "PORT": os.getenv("DB_PORT", "5432"),

            "CONN_MAX_AGE": 0 if IS_VERCEL else 60,

        }

    }

elif DEBUG:

    DATABASES = {

        "default": {

            "ENGINE": "django.db.backends.sqlite3",

            "NAME": BASE_DIR / "db.sqlite3",

        }

    }

else:

    raise ImproperlyConfigured(
        "PostgreSQL DATABASE_URL must be configured "
        "for production deployment."
    )


# ============================================================
# PASSWORD VALIDATION
# ============================================================

AUTH_PASSWORD_VALIDATORS = [

    {
        "NAME": (
            "django.contrib.auth.password_validation."
            "UserAttributeSimilarityValidator"
        ),
    },

    {
        "NAME": (
            "django.contrib.auth.password_validation."
            "MinimumLengthValidator"
        ),
    },

    {
        "NAME": (
            "django.contrib.auth.password_validation."
            "CommonPasswordValidator"
        ),
    },

    {
        "NAME": (
            "django.contrib.auth.password_validation."
            "NumericPasswordValidator"
        ),
    },

]


# ============================================================
# DJANGO REST FRAMEWORK
# ============================================================

REST_FRAMEWORK = {

    "DEFAULT_AUTHENTICATION_CLASSES": [

        "rest_framework_simplejwt.authentication.JWTAuthentication",

    ],

    "DEFAULT_PERMISSION_CLASSES": [

        "apps.users.permissions.IsConfiguredAdmin",

    ],

    "DEFAULT_PAGINATION_CLASS": (

        "rest_framework.pagination.PageNumberPagination"

    ),

    "PAGE_SIZE": 10,

    "DEFAULT_THROTTLE_CLASSES": [

        "rest_framework.throttling.AnonRateThrottle",

        "rest_framework.throttling.UserRateThrottle",

    ],

    "DEFAULT_THROTTLE_RATES": {

        "anon": "10/min",

        "user": "120/min",

    },

}


# ============================================================
# JWT AUTHENTICATION
# ============================================================

SIMPLE_JWT = {

    "ACCESS_TOKEN_LIFETIME": timedelta(minutes=30),

    "REFRESH_TOKEN_LIFETIME": timedelta(days=1),

    "ROTATE_REFRESH_TOKENS": True,

    "BLACKLIST_AFTER_ROTATION": False,

    "AUTH_HEADER_TYPES": ("Bearer",),

}


# ============================================================
# CORS CONFIGURATION
# React + Vite
# ============================================================

CORS_ALLOWED_ORIGINS = env_list(
    "CORS_ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173",
)

for variable in (
    "VERCEL_URL",
    "VERCEL_PROJECT_PRODUCTION_URL",
    "VERCEL_BRANCH_URL",
):
    host = os.getenv(variable)
    if host:
        origin = f"https://{normalize_host(host)}"
        if origin not in CORS_ALLOWED_ORIGINS:
            CORS_ALLOWED_ORIGINS.append(origin)

CORS_ALLOW_CREDENTIALS = env_bool(
    "CORS_ALLOW_CREDENTIALS",
    False,
)


# ============================================================
# CSRF CONFIGURATION
# ============================================================

CSRF_TRUSTED_ORIGINS = env_list(
    "CSRF_TRUSTED_ORIGINS",
)

for variable in (
    "VERCEL_URL",
    "VERCEL_PROJECT_PRODUCTION_URL",
    "VERCEL_BRANCH_URL",
):

    host = os.getenv(variable)

    if host:

        origin = f"https://{normalize_host(host)}"

        if origin not in CSRF_TRUSTED_ORIGINS:
            CSRF_TRUSTED_ORIGINS.append(origin)


# ============================================================
# PRODUCTION SECURITY
# ============================================================

if not DEBUG:

    SECURE_PROXY_SSL_HEADER = (
        "HTTP_X_FORWARDED_PROTO",
        "https",
    )

    SESSION_COOKIE_SECURE = True

    CSRF_COOKIE_SECURE = True

    SECURE_CONTENT_TYPE_NOSNIFF = True

    X_FRAME_OPTIONS = "DENY"


# ============================================================
# AI CONFIGURATION
# ============================================================

AI_API_KEY = os.getenv(
    "AI_API_KEY",
    "",
).strip()

AI_API_BASE_URL = (
    os.getenv("AI_API_BASE_URL", "").strip().rstrip("/")
    or "https://generativelanguage.googleapis.com/v1beta/openai"
)

AI_MODEL = (
    os.getenv("AI_MODEL", "").strip()
    or "gemini-3.5-flash-lite"
)

AI_TIMEOUT_SECONDS = int(
    os.getenv("AI_TIMEOUT_SECONDS", "45")
)


# ============================================================
# INTERNATIONALIZATION
# ============================================================

LANGUAGE_CODE = "fr-fr"

TIME_ZONE = "Indian/Antananarivo"

USE_I18N = True

USE_TZ = True


# ============================================================
# STATIC FILES
# ============================================================

STATIC_URL = "/static/"

STATIC_ROOT = BASE_DIR / "staticfiles"

STATICFILES_DIRS = []


# ============================================================
# MEDIA FILES
# ============================================================

MEDIA_URL = "/media/"

MEDIA_ROOT = BASE_DIR / "media"


# ============================================================
# EMAIL CONFIGURATION
# ============================================================

EMAIL_BACKEND = (
    "django.core.mail.backends.console.EmailBackend"
)


# ============================================================
# DEFAULT PRIMARY KEY
# ============================================================

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
