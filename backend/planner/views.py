from rest_framework import viewsets, generics
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.db.models import Sum
from .models import Subject, StudyTask, StudyLog
from .serializers import (
    RegisterSerializer, SubjectSerializer,
    StudyTaskSerializer, StudyLogSerializer
)

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

class SubjectViewSet(viewsets.ModelViewSet):
    serializer_class = SubjectSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Subject.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class StudyTaskViewSet(viewsets.ModelViewSet):
    serializer_class = StudyTaskSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return StudyTask.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class StudyLogViewSet(viewsets.ModelViewSet):
    serializer_class = StudyLogSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return StudyLog.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard(request):
    tasks = StudyTask.objects.filter(user=request.user)
    total_hours = StudyLog.objects.filter(user=request.user).aggregate(
        total=Sum('hours'))['total'] or 0

    return Response({
        'total_subjects': Subject.objects.filter(user=request.user).count(),
        'total_tasks': tasks.count(),
        'completed_tasks': tasks.filter(is_completed=True).count(),
        'pending_tasks': tasks.filter(is_completed=False).count(),
        'total_hours': total_hours,
    })
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):
    return Response({
        'username': request.user.username,
        'email': request.user.email,
    })