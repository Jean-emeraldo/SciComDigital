from django.urls import path

from .views import (
    ImportLegacyPublicationsView,
    ManagedPublicationListView,
    PublicationListCreateView,
)

urlpatterns = [
    path("managed/", ManagedPublicationListView.as_view(), name="publication-managed-list"),
    path("", PublicationListCreateView.as_view(), name="publication-list"),
    path(
        "import-legacy/",
        ImportLegacyPublicationsView.as_view(),
        name="publication-import-legacy",
    ),
]