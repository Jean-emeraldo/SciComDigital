from django.urls import path

from .views import AdminTokenObtainPairView, AdminTokenRefreshView

urlpatterns = [
    path("login/", AdminTokenObtainPairView.as_view(), name="admin-login"),
    path("token/refresh/", AdminTokenRefreshView.as_view(), name="token_refresh"),
]
