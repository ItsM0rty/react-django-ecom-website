from django.urls import path
from rest_framework.routers import DefaultRouter

from api.views import LabelViewSet, GroupViewSet, OrderViewSet, ItemViewSet, ReviewView, StripePaymentView, placeOrder, updateOrderToPaid, OrderTrackingViewSet

router = DefaultRouter()
router.register('labels', LabelViewSet, basename='labels')
router.register('groups', GroupViewSet, basename='groups')
router.register('items', ItemViewSet, basename='items')
router.register('orders', OrderViewSet, basename='orders')
router.register('order-tracking', OrderTrackingViewSet, basename='order-tracking')

urlpatterns = [*router.urls,
    path('placeorder/', placeOrder, name='create-order'),
    path('orders/<str:pk>/pay/', updateOrderToPaid, name="pay"),
    path('stripe-payment/', StripePaymentView.as_view(),
        name='stipe-payment'),
    path('products/<str:pk>/reviews/', ReviewView.as_view(), name='product-reviews'),
]
