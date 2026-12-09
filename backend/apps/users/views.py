from rest_framework import permissions
from rest_framework.throttling import AnonRateThrottle
from rest_framework_simplejwt.views import TokenObtainPairView

from .serializers import AdminTokenObtainPairSerializer


class AdminTokenObtainPairView(TokenObtainPairView):
    permission_classes = (permissions.AllowAny,)
    throttle_classes = (AnonRateThrottle,)
    serializer_class = AdminTokenObtainPairSerializer
