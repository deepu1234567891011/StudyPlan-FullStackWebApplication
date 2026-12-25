from django.urls import path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import RegisterView, SubjectViewSet, StudyTaskViewSet, StudyLogViewSet, dashboard, profile

router = DefaultRouter()
router.register('subjects', SubjectViewSet, basename='subject')
router.register('tasks', StudyTaskViewSet, basename='task')
router.register('logs', StudyLogViewSet, basename='log')

urlpatterns = [
    path('register/', RegisterView.as_view()),
    path('login/', TokenObtainPairView.as_view()),
    path('token/refresh/', TokenRefreshView.as_view()),
    path('dashboard/', dashboard),
    path('profile/', profile),
] + router.urls