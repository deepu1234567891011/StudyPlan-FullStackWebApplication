from django.contrib import admin
from .models import Subject, StudyTask, StudyLog

admin.site.register(Subject)
admin.site.register(StudyTask)
admin.site.register(StudyLog)