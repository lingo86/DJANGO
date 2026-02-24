from django.urls import path

from . import views

urlpatterns = [
    path('explore/<path:page_path>/', views.explore_view),
]
