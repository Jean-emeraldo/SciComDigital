import json
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from django.conf import settings
from rest_framework import serializers, status
from rest_framework.response import Response
from rest_framework.throttling import UserRateThrottle
from rest_framework.views import APIView

from apps.users.permissions import IsConfiguredAdmin


class ChatRequestSerializer(serializers.Serializer):
    message = serializers.CharField(max_length=12000, trim_whitespace=True)
    history = serializers.ListField(
        child=serializers.DictField(),
        required=False,
        max_length=20,
    )

    def validate_history(self, history):
        validated = []
        for item in history:
            role = item.get("role")
            content = item.get("content")
            if role not in ("user", "assistant") or not isinstance(content, str):
                raise serializers.ValidationError(
                    "Chaque message de l'historique doit avoir un rôle et un texte valides."
                )
            validated.append({"role": role, "content": content[:12000]})
        return validated


class AssistantChatView(APIView):
    permission_classes = (IsConfiguredAdmin,)
    throttle_classes = (UserRateThrottle,)

    def post(self, request):
        serializer = ChatRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        if not settings.AI_API_KEY:
            return Response(
                {
                    "detail": (
                        "L'assistant IA n'est pas configuré. "
                        "Ajoutez AI_API_KEY dans backend/.env ou dans les variables "
                        "d'environnement du déploiement, puis redémarrez Django."
                    )
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        messages = [
            {
                "role": "system",
                "content": (
                    "Tu es le guide éditorial de SciCom Digital. "
                    "Aide l'utilisateur pas à pas à préparer des communications "
                    "scientifiques, des campagnes et des publications. "
                    "Réponds en français, avec clarté et précision ; pose une question "
                    "si le contexte manque. N'invente pas de faits scientifiques et "
                    "signale les incertitudes."
                ),
            },
            *serializer.validated_data.get("history", []),
            {"role": "user", "content": serializer.validated_data["message"]},
        ]
        payload = json.dumps(
            {"model": settings.AI_MODEL, "messages": messages, "temperature": 0.5}
        ).encode("utf-8")
        provider_request = Request(
            f"{settings.AI_API_BASE_URL}/chat/completions",
            data=payload,
            headers={
                "Authorization": f"Bearer {settings.AI_API_KEY}",
                "Content-Type": "application/json",
            },
            method="POST",
        )

        try:
            with urlopen(
                provider_request, timeout=settings.AI_TIMEOUT_SECONDS
            ) as response:
                result = json.loads(response.read())
            answer = result["choices"][0]["message"]["content"]
            if not isinstance(answer, str) or not answer.strip():
                raise ValueError("Empty completion")
        except HTTPError as error:
            if error.code in (401, 403):
                detail = "Le fournisseur IA a refusé la clé ou le modèle configuré."
            elif error.code == 400:
                detail = (
                    "Le fournisseur IA a rejeté la demande. Vérifiez que le modèle "
                    "configuré est disponible et compatible."
                )
            elif error.code == 404:
                detail = (
                    "L'URL ou le modèle du fournisseur IA est introuvable. Vérifiez "
                    "AI_API_BASE_URL et AI_MODEL."
                )
            elif error.code == 429:
                detail = (
                    "Le quota ou la limite de requêtes Gemini est atteint. Vérifiez "
                    "les quotas et la facturation du projet Google AI Studio."
                )
            elif error.code >= 500:
                detail = (
                    f"Le fournisseur IA rencontre une panne temporaire "
                    f"(HTTP {error.code}). Réessayez plus tard."
                )
            else:
                detail = (
                    f"Le fournisseur IA a refusé la demande (HTTP {error.code})."
                )
            return Response(
                {"detail": detail},
                status=status.HTTP_502_BAD_GATEWAY,
            )
        except (URLError, TimeoutError):
            return Response(
                {"detail": "Le fournisseur IA est injoignable ou a dépassé le délai."},
                status=status.HTTP_502_BAD_GATEWAY,
            )
        except (KeyError, IndexError, TypeError, ValueError, json.JSONDecodeError):
            return Response(
                {"detail": "Le fournisseur IA a renvoyé une réponse invalide."},
                status=status.HTTP_502_BAD_GATEWAY,
            )

        return Response({"answer": answer})
