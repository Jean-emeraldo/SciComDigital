from django.urls import path

from .views import AdminTokenObtainPairView, GoogleSignInView

urlpatterns = [
    path("login/", AdminTokenObtainPairView.as_view(), name="admin-login"),
    path("google/", GoogleSignInView.as_view(), name="google-login"),
]