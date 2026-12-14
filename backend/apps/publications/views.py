import hashlib

from django.db import transaction
from django.utils.text import slugify
from django.utils import timezone
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.throttling import UserRateThrottle
from rest_framework.views import APIView

from apps.users.permissions import IsConfiguredAdmin

from .models import Publication
from .serializers import ImportedPublicationSerializer, PublicationSerializer


class PublicationListCreateView(generics.ListCreateAPIView):
    serializer_class = PublicationSerializer
    throttle_classes = (UserRateThrottle,)

    def get_queryset(self):
        return Publication.objects.filter(
            is_published=True,
            published_at__lte=timezone.now(),
        ).order_by(
            "-published_at", "-created_at"
        )

    def get_permissions(self):
        if self.request.method == "GET":
            return [permissions.AllowAny()]
        return [IsConfiguredAdmin()]

    def perform_create(self, serializer):
        serializer.save(
            slug=(
                f"{slugify(serializer.validated_data['title'])[:38] or 'publication'}"
                f"-{hashlib.sha256(serializer.validated_data['title'].encode()).hexdigest()[:8]}"
            ),
            created_by=self.request.user,
            is_published=True,
            published_at=serializer.validated_data.get("published_at") or timezone.now(),
        )


class ManagedPublicationListView(generics.ListAPIView):
    serializer_class = PublicationSerializer
    permission_classes = (IsConfiguredAdmin,)
    throttle_classes = (UserRateThrottle,)

    def get_queryset(self):
        return Publication.objects.all().order_by("-created_at")


class ImportLegacyPublicationsView(APIView):
    permission_classes = (IsConfiguredAdmin,)
    throttle_classes = (UserRateThrottle,)

    def post(self, request):
        serializer = ImportedPublicationSerializer(data=request.data, many=True)
        serializer.is_valid(raise_exception=True)
        imported = 0

        with transaction.atomic():
            for item in serializer.validated_data:
                external_id = f"user-{request.user.pk}:{item['id']}"
                Publication.objects.update_or_create(
                    external_id=external_id,
                    defaults={
                        "title": item["title"],
                        "slug": (
                            f"legacy-{request.user.pk}-"
                            f"{hashlib.sha256(external_id.encode()).hexdigest()[:16]}"
                        ),
                        "content": item["description"],
                        "kind": item["kind"],
                        "channel": item.get("channel", ""),
                        "image_url": (
                            item.get("image", "")
                            if item.get("image", "").startswith(("https://", "http://"))
                            else ""
                        ),
                        "created_by": request.user,
                        "is_published": True,
                        "published_at": timezone.now(),
                    },
                )
                imported += 1

        return Response({"imported": imported}, status=status.HTTP_200_OK)
