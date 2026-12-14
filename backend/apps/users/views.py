from rest_framework import permissions
from rest_framework.throttling import AnonRateThrottle
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .serializers import AdminTokenObtainPairSerializer, AdminTokenRefreshSerializer


class AdminTokenObtainPairView(TokenObtainPairView):
    permission_classes = (permissions.AllowAny,)
    throttle_classes = (AnonRateThrottle,)
    serializer_class = AdminTokenObtainPairSerializer


class AdminTokenRefreshView(TokenRefreshView):
    permission_classes = (permissions.AllowAny,)
    serializer_class = AdminTokenRefreshSerializer
