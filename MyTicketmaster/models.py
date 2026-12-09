from django.db import models

class SavedEvent(models.Model):
    event_id = models.CharField(max_length=100, unique=True) # Prevents same ticket from being saved more than once
    event_name = models.CharField(max_length=255)
    event_url = models.URLField(max_length=500)
    event_image = models.URLField(max_length=1000)
    # event_date and event_time are already formatted into strings in js file, so use CharField instead of DateField and TimeField
    event_date = models.CharField(max_length=50)
    event_time = models.CharField(max_length=50)
    venue = models.CharField(max_length=255)
    address = models.CharField(max_length=255)
    event_location = models.CharField(max_length=255)
    notes = models.TextField(blank=True) # Allows notes field to be empty
    def __str__(self):
        return self.event_name