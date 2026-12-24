from django.contrib import admin
from .models import Student, Teacher, Attendance, Exam, Result, Fee


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'email', 'course', 'status')
    search_fields = ('name', 'email')
    list_filter = ('status', 'course')


@admin.register(Teacher)
class TeacherAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'email', 'subject')
    search_fields = ('name', 'email')


@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    list_display = ('id', 'student', 'date', 'status')
    list_filter = ('date', 'status')
    search_fields = ('student__name',)


@admin.register(Exam)
class ExamAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'subject', 'total_marks', 'exam_date')
    search_fields = ('name', 'subject')


@admin.register(Result)
class ResultAdmin(admin.ModelAdmin):
    list_display = ('id', 'student', 'exam', 'marks_obtained')
    search_fields = ('student__name', 'exam__name')


@admin.register(Fee)
class FeeAdmin(admin.ModelAdmin):
    list_display = ('id', 'student', 'total_amount', 'paid_amount', 'status', 'due_date')
    list_filter = ('status',)
    search_fields = ('student__name',)