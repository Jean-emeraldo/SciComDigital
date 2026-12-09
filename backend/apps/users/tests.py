from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import override_settings
from rest_framework.test import APITestCase


class AdminLoginTests(APITestCase):
    def setUp(self):
        user_model = get_user_model()
        self.admin = user_model.objects.create_user(
            username="admin",
            email="admin@example.com",
            password="Correct-password-123",
            is_staff=True,
        )
        self.member = user_model.objects.create_user(
            username="member",
            email="member@example.com",
            password="Correct-password-123",
        )

    def test_staff_user_can_sign_in_with_email(self):
        response = self.client.post(
            "/api/auth/login/",
            {"email": self.admin.email, "password": "Correct-password-123"},
        )

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data["access"])
        self.assertEqual(response.data["user"]["email"], self.admin.email)

    def test_non_staff_user_cannot_sign_in(self):
        response = self.client.post(
            "/api/auth/login/",
            {"email": self.member.email, "password": "Correct-password-123"},
        )

        self.assertEqual(response.status_code, 401)
        self.assertNotIn("access", response.data)

    def test_invalid_password_is_rejected(self):
        response = self.client.post(
            "/api/auth/login/",
            {"email": self.admin.email, "password": "incorrect"},
        )

        self.assertEqual(response.status_code, 401)

    @override_settings(GOOGLE_OAUTH_CLIENT_ID="configured-client")
    def test_google_sign_in_uses_verified_existing_admin(self):
        with (
            patch(
                "apps.users.views.google_jwks_client.get_signing_key_from_jwt"
            ) as get_signing_key,
            patch("apps.users.views.jwt.decode") as decode,
        ):
            get_signing_key.return_value.key = "verified-google-public-key"
            decode.return_value = {
                "aud": "configured-client",
                "iss": "https://accounts.google.com",
                "email": self.admin.email,
                "email_verified": True,
            }

            response = self.client.post(
                "/api/auth/google/",
                {"credential": "google-id-token"},
                format="json",
            )

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data["access"])
        decode.assert_called_once_with(
            "google-id-token",
            "verified-google-public-key",
            algorithms=["RS256"],
            audience="configured-client",
            issuer=["accounts.google.com", "https://accounts.google.com"],
        )

    @override_settings(GOOGLE_OAUTH_CLIENT_ID="configured-client")
    def test_google_sign_in_rejects_an_unverified_email(self):
        with (
            patch(
                "apps.users.views.google_jwks_client.get_signing_key_from_jwt"
            ) as get_signing_key,
            patch("apps.users.views.jwt.decode") as decode,
        ):
            get_signing_key.return_value.key = "verified-google-public-key"
            decode.return_value = {
                "aud": "configured-client",
                "iss": "accounts.google.com",
                "email": self.admin.email,
                "email_verified": False,
            }

            response = self.client.post(
                "/api/auth/google/",
                {"credential": "google-id-token"},
                format="json",
            )

        self.assertEqual(response.status_code, 401)
