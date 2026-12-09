from django.shortcuts import render, redirect
from .models import SavedEvent
from .forms import SavedEventForm, EventNotesForm
from django.contrib import messages #will be used for duplicate saved events

def search_events(request):
    return render(request, 'ticketmaster.html')

def display_events(request):
    events = SavedEvent.objects.all()
    context = {'events': events}
    return render(request, 'saved-events.html', context)

def add_event(request):
    form = SavedEventForm(request.POST or None)
    if request.method == 'POST':
        event_id = request.POST.get('event_id')
        if SavedEvent.objects.filter(event_id=event_id).exists():
            messages.warning(request, 'Event has already been saved.')
            return redirect('display_events')
        if form.is_valid():
            form.save()
            return redirect('display_events')
    context = {'form': form}
    return render(request, 'add-event.html', context)

def delete_event(request, event_id):
    event = SavedEvent.objects.get(id=event_id)
    if request.method == 'POST':
        event.delete()
        return redirect('display_events')
    context = {'event': event}
    return render(request, 'delete-event.html', context)

def update_event(request, event_id):
    event = SavedEvent.objects.get(id=event_id)
    form = EventNotesForm(request.POST or None, instance=event)
    if request.method == 'POST':
        if form.is_valid():
            form.save()
            return redirect('display_events')
    context = {'form': form,'event': event}
    return render(request, 'update-event.html', context)