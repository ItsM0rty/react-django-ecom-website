from django.contrib import admin
from api.models import *

# Register your models here.
admin.site.register(Category)
admin.site.register(Brand)
admin.site.register(Product)
admin.site.register(Review)
admin.site.register(Order)
admin.site.register(OrderItem)
admin.site.register(ShippingAddress)


@admin.register(OrderTracking)
class OrderTrackingAdmin(admin.ModelAdmin):
    list_display = ('order', 'status', 'carrier', 'tracking_number', 'estimated_delivery', 'last_updated')
    list_filter = ('status', 'carrier', 'created_at')
    search_fields = ('order__id', 'tracking_number')
    readonly_fields = ('created_at', 'last_updated')
    fieldsets = (
        ('Order Information', {
            'fields': ('order',)
        }),
        ('Tracking Details', {
            'fields': ('status', 'tracking_number', 'carrier', 'estimated_delivery')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'last_updated'),
            'classes': ('collapse',)
        }),
    )
