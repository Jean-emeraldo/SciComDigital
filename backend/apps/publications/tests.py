from datetime import timedelta

from django.contrib.auth import get_user_model
from django.test import override_settings
from django.utils import timezone
from rest_framework.test import APITestCase


@override_settings(ADMIN_LOGIN_EMAIL="editor@example.com")
class PublicationApiTests(APITestCase):
    def setUp(self):
        self.admin = get_user_model().objects.create_user(
            username="editor",
            email="editor@example.com",
            password="Correct-password-123",
            is_staff=True,
        )

    def test_admin_can_create_and_public_can_read_publication(self):
        self.client.force_authenticate(self.admin)
        response = self.client.post(
            "/api/publications/",
            {
                "title": "Biodiversité marine",
                "description": "Un résumé scientifique.",
                "kind": "Annonce",
                "channel": "SciCom Digital",
            },
        )

        self.assertEqual(response.status_code, 201)
        self.assertFalse(response.data["is_scheduled"])
        self.client.force_authenticate(user=None)
        public_response = self.client.get("/api/publications/")
        self.assertEqual(public_response.status_code, 200)
        self.assertEqual(public_response.data["results"][0]["title"], "Biodiversité marine")

    def test_future_publication_is_not_visible_yet(self):
        self.client.force_authenticate(self.admin)
        response = self.client.post(
            "/api/publications/",
            {
                "title": "Publication programmée",
                "description": "Visible à la date prévue.",
                "kind": "Campagne",
                "channel": "",
                "published_at": (timezone.now() + timedelta(days=1)).isoformat(),
            },
        )

        self.assertEqual(response.status_code, 201)
        self.client.force_authenticate(user=None)
        self.assertEqual(self.client.get("/api/publications/").data["count"], 0)

    def test_scheduled_announcement_is_visible_only_in_the_admin_list(self):
        self.client.force_authenticate(self.admin)
        response = self.client.post(
            "/api/publications/",
            {
                "title": "Annonce programmée",
                "description": "Disponible à la date prévue.",
                "kind": "Annonce",
                "published_at": (timezone.now() + timedelta(days=1)).isoformat(),
            },
        )
        self.assertEqual(response.status_code, 201)

        managed_response = self.client.get("/api/publications/managed/")
        self.assertEqual(managed_response.status_code, 200)
        managed_items = managed_response.data["results"]
        self.assertEqual(managed_items[0]["title"], "Annonce programmée")
        self.assertTrue(managed_items[0]["is_published"])
        self.assertTrue(managed_items[0]["is_scheduled"])

        self.client.force_authenticate(user=None)
        self.assertEqual(
            self.client.get("/api/publications/managed/").status_code,
            401,
        )
        public_response = self.client.get("/api/publications/")
        self.assertEqual(public_response.status_code, 200)
        self.assertFalse(
            any(item["title"] == "Annonce programmée" for item in public_response.data["results"])
        )

    def test_local_publications_import_is_idempotent(self):
        self.client.force_authenticate(self.admin)
        legacy_item = {
            "id": "created-123",
            "title": "Ancienne publication",
            "description": "Contenu importé du navigateur.",
            "kind": "Annonce",
            "channel": "LinkedIn",
        }

        first = self.client.post(
            "/api/publications/import-legacy/",
            [legacy_item],
            format="json",
        )
        second = self.client.post(
            "/api/publications/import-legacy/",
            [legacy_item],
            format="json",
        )

        self.assertEqual(first.status_code, 200)
        self.assertEqual(second.status_code, 200)
        self.assertEqual(self.client.get("/api/publications/").data["count"], 1)

    def test_publication_creation_requires_admin(self):
        response = self.client.post(
            "/api/publications/",
            {
                "title": "Non autorisée",
                "description": "Contenu",
                "kind": "Annonce",
            },
        )

        self.assertEqual(response.status_code, 401)

    def test_other_staff_user_cannot_create_publications(self):
        other_admin = get_user_model().objects.create_user(
            username="other-editor",
            email="other-editor@example.com",
            password="Correct-password-123",
            is_staff=True,
        )
        self.client.force_authenticate(other_admin)
        response = self.client.post(
            "/api/publications/",
            {
                "title": "Non autorisée",
                "description": "Contenu",
                "kind": "Annonce",
            },
        )

        self.assertEqual(response.status_code, 403)
