from django.urls import path
from django.contrib import admin
from storage.views import join_waitlist

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/waitlist/', join_waitlist),
    
]
