from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Slot
from .serializers import SlotSerializer

@api_view(['GET'])
def available_slots(request):
    slots = Slot.objects.filter(is_booked=False)
    serializer = SlotSerializer(slots, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def booked_slots(request):
    slots = Slot.objects.filter(is_booked=True)
    serializer = SlotSerializer(slots, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def book_slot(request, pk):
    try:
        slot = Slot.objects.get(id=pk)
        if slot.is_booked:
            return Response({'message': 'Already booked'})
        slot.is_booked = True
        slot.save()
        return Response({'message': 'Slot booked successfully'})
    except Slot.DoesNotExist:
        return Response({'message': 'Slot not found'})
