from django.urls import path
from . import views

urlpatterns = [
    path('', views.search_events, name='search_events'),
    path('saved/', views.display_events, name='display_events'),
    path('add/', views.add_event, name='add_event'),
    path('delete/<int:event_id>/', views.delete_event, name='delete_event'),
    path('update/<int:event_id>/', views.update_event, name='update_event'),
]