import json
from urllib.error import HTTPError
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import override_settings
from rest_framework.test import APITestCase


@override_settings(ADMIN_LOGIN_EMAIL="editor@example.com")
class AssistantApiTests(APITestCase):
    def setUp(self):
        self.admin = get_user_model().objects.create_user(
            username="editor",
            email="editor@example.com",
            password="Correct-password-123",
            is_staff=True,
        )
        self.client.force_authenticate(self.admin)

    @override_settings(AI_API_KEY="")
    def test_chat_reports_missing_provider_configuration(self):
        response = self.client.post(
            "/api/assistant/chat/",
            {"message": "Résume cet article."},
            format="json",
        )

        self.assertEqual(response.status_code, 503)
        self.assertIn("AI_API_KEY", response.data["detail"])

    def test_chat_requires_an_administrator(self):
        self.client.force_authenticate(user=None)
        response = self.client.post(
            "/api/assistant/chat/",
            {"message": "Bonjour"},
            format="json",
        )

        self.assertEqual(response.status_code, 401)

    @override_settings(
        AI_API_KEY="test-key",
        AI_API_BASE_URL="https://ai.example/v1",
        AI_MODEL="test-model",
    )
    @patch("apps.treatments.views.urlopen")
    def test_chat_returns_the_provider_response(self, urlopen):
        response_context = urlopen.return_value.__enter__.return_value
        response_context.read.return_value = json.dumps(
            {"choices": [{"message": {"content": "Voici le résumé."}}]}
        ).encode()

        response = self.client.post(
            "/api/assistant/chat/",
            {"message": "Résume cet article.", "history": []},
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["answer"], "Voici le résumé.")
        provider_request = urlopen.call_args.args[0]
        self.assertEqual(provider_request.full_url, "https://ai.example/v1/chat/completions")
        self.assertEqual(provider_request.get_header("Authorization"), "Bearer test-key")

    @override_settings(AI_API_KEY="test-key")
    @patch(
        "apps.treatments.views.urlopen",
        side_effect=HTTPError("https://ai.example", 429, "Too Many Requests", None, None),
    )
    def test_chat_explains_provider_quota_errors(self, urlopen):
        response = self.client.post(
            "/api/assistant/chat/",
            {"message": "Bonjour"},
            format="json",
        )

        self.assertEqual(response.status_code, 502)
        self.assertIn("quota", response.data["detail"])
