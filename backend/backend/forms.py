from django import forms
from .models import User

class CustomUserForm(forms.ModelForm):
    class Meta:
        model = User
        fields = ['name', 'email', 'dob']
        widgets = {
            'dob': forms.DateInput(attrs={'type': 'date'}),
        }
        