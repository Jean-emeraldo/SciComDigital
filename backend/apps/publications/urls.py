from django.urls import path

from .views import ImportLegacyPublicationsView, PublicationListCreateView

urlpatterns = [
    path("", PublicationListCreateView.as_view(), name="publication-list"),
    path(
        "import-legacy/",
        ImportLegacyPublicationsView.as_view(),
        name="publication-import-legacy",
    ),
]