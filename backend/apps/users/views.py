import jwt
from django.conf import settings
from django.contrib.auth import get_user_model
from rest_framework import permissions, status
from rest_framework.exceptions import APIException, AuthenticationFailed
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView
from jwt.exceptions import PyJWKClientConnectionError, PyJWKClientError

from .serializers import AdminTokenObtainPairSerializer


google_jwks_client = jwt.PyJWKClient(
    "https://www.googleapis.com/oauth2/v3/certs",
    timeout=10,
)


class GoogleProviderUnavailable(APIException):
    status_code = status.HTTP_503_SERVICE_UNAVAILABLE
    default_detail = "Le service Google est temporairement indisponible."
    default_code = "google_unavailable"


class AdminTokenObtainPairView(TokenObtainPairView):
    permission_classes = (permissions.AllowAny,)
    throttle_classes = (AnonRateThrottle,)
    serializer_class = AdminTokenObtainPairSerializer


class GoogleSignInView(APIView):
    permission_classes = (permissions.AllowAny,)
    throttle_classes = (AnonRateThrottle,)

    def post(self, request):
        if not settings.GOOGLE_OAUTH_CLIENT_ID:
            raise GoogleProviderUnavailable(
                "La connexion Google n'est pas configurée. "
                "Renseignez GOOGLE_OAUTH_CLIENT_ID dans backend/.env."
            )

        credential = request.data.get("credential")
        if not isinstance(credential, str) or not credential:
            raise AuthenticationFailed("Le jeton Google est absent ou invalide.")

        try:
            signing_key = google_jwks_client.get_signing_key_from_jwt(credential)
        except PyJWKClientConnectionError as error:
            raise GoogleProviderUnavailable() from error
        except jwt.InvalidTokenError as error:
            raise AuthenticationFailed("Le jeton Google est invalide.") from error
        except PyJWKClientError as error:
            raise AuthenticationFailed("Le jeton Google est invalide.") from error

        try:
            claims = jwt.decode(
                credential,
                signing_key.key,
                algorithms=["RS256"],
                audience=settings.GOOGLE_OAUTH_CLIENT_ID,
                issuer=["accounts.google.com", "https://accounts.google.com"],
            )
        except jwt.InvalidTokenError as error:
            raise AuthenticationFailed("Le jeton Google est invalide.") from error

        if (
            claims.get("email_verified") is not True
            or not claims.get("email")
        ):
            raise AuthenticationFailed("Le compte Google n'a pas pu être vérifié.")

        user_model = get_user_model()
        matching_users = list(
            user_model.objects.filter(
                email__iexact=claims["email"],
                is_active=True,
            )[:2]
        )
        if len(matching_users) != 1:
            raise AuthenticationFailed(
                "Aucun compte SciCom Digital n'est associé à cet e-mail."
            )
        user = matching_users[0]
        if not user.is_staff:
            raise AuthenticationFailed(
                "Seuls les comptes administrateurs peuvent accéder à cet espace."
            )

        refresh = RefreshToken.for_user(user)
        return Response(
            {
                "refresh": str(refresh),
                "access": str(refresh.access_token),
                "user": {
                    "id": user.pk,
                    "email": user.email,
                    "name": user.get_full_name() or user.get_username(),
                },
            },
            status=status.HTTP_200_OK,
        )

# Create your views here.
