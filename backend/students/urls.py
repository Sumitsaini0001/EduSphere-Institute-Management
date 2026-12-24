
from django.urls import path, include
from .views import login_api
from rest_framework.routers import DefaultRouter

from .views import (
    StudentViewSet,
    TeacherViewSet,
    AttendanceViewSet,
    ExamViewSet,
    ResultViewSet,
    FeeViewSet
)

router = DefaultRouter()

router.register('students', StudentViewSet, basename='student')
router.register('teachers', TeacherViewSet, basename='teacher')
router.register('attendance', AttendanceViewSet, basename='attendance')
router.register('exams', ExamViewSet, basename='exam')
router.register('results', ResultViewSet, basename='result')
router.register('fees', FeeViewSet, basename='fee')

urlpatterns = [
    path('login/', login_api, name='login'),
    path('', include(router.urls)),
]
