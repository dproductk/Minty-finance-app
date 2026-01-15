
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
import json
from .models import Waitlist


@csrf_exempt
@require_POST
def join_waitlist(request):
    try:
        data = json.loads(request.body)
        email = data.get('email')
        name = data.get('name', '')
        
        if not email:
            return JsonResponse({'error': 'Email is required'}, status=400)
            
        Waitlist.objects.get_or_create(email=email, defaults={'name': name})
        return JsonResponse({'message': 'Success'})
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=400)
