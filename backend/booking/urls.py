from django.urls import path
from . import views

urlpatterns = [
    path('available/', views.available_slots),
    path('booked/', views.booked_slots),
    path('book/<int:pk>/', views.book_slot),
]