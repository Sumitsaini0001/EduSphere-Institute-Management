
from rest_framework import viewsets
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token

from .models import Student, Teacher, Attendance, Exam, Result, Fee

from .serializers import (
    StudentSerializer,
    TeacherSerializer,
    AttendanceSerializer,
    ExamSerializer,
    ResultSerializer,
    FeeSerializer
)


class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all().order_by('-id')
    serializer_class = StudentSerializer


class TeacherViewSet(viewsets.ModelViewSet):
    queryset = Teacher.objects.all().order_by('-id')
    serializer_class = TeacherSerializer


class AttendanceViewSet(viewsets.ModelViewSet):
    queryset = Attendance.objects.all().order_by('-date', '-id')
    serializer_class = AttendanceSerializer


class ExamViewSet(viewsets.ModelViewSet):
    queryset = Exam.objects.all().order_by('-id')
    serializer_class = ExamSerializer


class ResultViewSet(viewsets.ModelViewSet):
    queryset = Result.objects.all().order_by('-id')
    serializer_class = ResultSerializer


class FeeViewSet(viewsets.ModelViewSet):
    queryset = Fee.objects.select_related('student').all().order_by('-id')
    serializer_class = FeeSerializer
@api_view(['POST'])
@permission_classes([AllowAny])
def login_api(request):
    email = request.data.get('email')
    password = request.data.get('password')

    user = authenticate(
        request,
        username=email,
        password=password
    )

    if user is not None:
        token, created = Token.objects.get_or_create(user=user)

        return Response({
            'success': True,
            'token': token.key,
            'username': user.username
        })

    return Response({
        'success': False,
        'message': 'Invalid email or password'
    }, status=401)