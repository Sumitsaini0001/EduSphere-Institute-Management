
from rest_framework import serializers
from .models import Student, Teacher, Attendance, Exam, Result, Fee

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = '__all__'


class TeacherSerializer(serializers.ModelSerializer):
    class Meta:
        model = Teacher
        fields = '__all__'


class AttendanceSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(
        source='student.name',
        read_only=True
    )

    class Meta:
        model = Attendance
        fields = '__all__'


class ExamSerializer(serializers.ModelSerializer):
    class Meta:
        model = Exam
        fields = '__all__'


class ResultSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(
        source='student.name',
        read_only=True
    )
    exam_name = serializers.CharField(
        source='exam.name',
        read_only=True
    )
    percentage = serializers.SerializerMethodField()
    grade = serializers.SerializerMethodField()

    class Meta:
        model = Result
        fields = '__all__'

    def get_percentage(self, obj):
        if obj.exam.total_marks == 0:
            return 0
        return round(
            (obj.marks_obtained / obj.exam.total_marks) * 100, 2
        )

    def get_grade(self, obj):
        percentage = self.get_percentage(obj)

        if percentage >= 90:
            return 'A+'
        elif percentage >= 80:
            return 'A'
        elif percentage >= 70:
            return 'B'
        elif percentage >= 60:
            return 'C'
        elif percentage >= 40:
            return 'D'
        return 'F'
class FeeSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(
        source='student.name',
        read_only=True
    )

    pending_amount = serializers.ReadOnlyField()

    class Meta:
        model = Fee
        fields = '__all__'

    def validate(self, data):
        total = data.get(
            'total_amount',
            getattr(self.instance, 'total_amount', 0)
        )

        paid = data.get(
            'paid_amount',
            getattr(self.instance, 'paid_amount', 0)
        )

        if paid > total:
            raise serializers.ValidationError(
                "Paid amount cannot exceed total amount."
            )

        if paid < 0 or total <= 0:
            raise serializers.ValidationError(
                "Please enter valid fee amounts."
            )

        if paid == total:
            data['status'] = 'Paid'
        elif paid == 0:
            data['status'] = 'Pending'
        else:
            data['status'] = 'Partial'

        return data