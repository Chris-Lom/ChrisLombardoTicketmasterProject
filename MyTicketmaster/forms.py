from django import forms
from .models import SavedEvent

class SavedEventForm(forms.ModelForm):
    class Meta:
        model = SavedEvent
        fields = '__all__'

class EventNotesForm(forms.ModelForm):
    class Meta:
        model = SavedEvent
        fields = ['notes']