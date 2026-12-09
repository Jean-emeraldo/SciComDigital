from io import StringIO
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.core.management import call_command
from django.test import override_settings
from rest_framework.test import APITestCase


@override_settings(ADMIN_LOGIN_EMAIL="admin@example.com")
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

    def test_staff_user_with_another_email_cannot_sign_in(self):
        other_admin = get_user_model().objects.create_user(
            username="other-admin",
            email="other-admin@example.com",
            password="Correct-password-123",
            is_staff=True,
        )
        response = self.client.post(
            "/api/auth/login/",
            {"email": other_admin.email, "password": "Correct-password-123"},
        )

        self.assertEqual(response.status_code, 401)
        self.assertNotIn("access", response.data)

    def test_invalid_password_is_rejected(self):
        response = self.client.post(
            "/api/auth/login/",
            {"email": self.admin.email, "password": "incorrect"},
        )

        self.assertEqual(response.status_code, 401)

    def test_google_sign_in_endpoint_is_removed(self):
        response = self.client.post(
            "/api/auth/google/",
            {"credential": "unused"},
            format="json",
        )

        self.assertEqual(response.status_code, 404)

    def test_configure_admin_updates_email_and_hashes_password(self):
        new_password = "A-new-unique-admin-password-2026"
        output = StringIO()
        with (
            patch(
                "apps.users.management.commands.configure_admin.getpass",
                side_effect=[new_password, new_password],
            ),
        ):
            call_command("configure_admin", stdout=output)

        self.admin.refresh_from_db()
        self.assertEqual(self.admin.email, "admin@example.com")
        self.assertTrue(self.admin.check_password(new_password))
        self.assertNotEqual(self.admin.password, new_password)
        self.assertNotIn(new_password, output.getvalue())
        self.assertNotIn(self.admin.email, output.getvalue())
