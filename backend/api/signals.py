from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from django.utils import timezone
from .models import ShoppingList, Item

@receiver([post_save, post_delete], sender=Item)
def touch_shopping_list(sender, instance, **kwargs):
    ShoppingList.objects.filter(pk=instance.shopping_list_id).update(
        updated_at=timezone.now()
    )