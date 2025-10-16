import React, { useState, useEffect } from 'react';
import { ProgressBar, Badge, Card } from 'react-bootstrap';
import httpService from '../services/httpService';
import './orderTrackingTimeline.css';

function OrderTrackingTimeline({ orderId }) {
  const [tracking, setTracking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const statusStages = [
    { key: 'pending', label: 'Order Placed', icon: 'fas fa-box' },
    { key: 'processing', label: 'Processing', icon: 'fas fa-cogs' },
    { key: 'shipped', label: 'Shipped', icon: 'fas fa-truck' },
    { key: 'in_transit', label: 'In Transit', icon: 'fas fa-map-marked-alt' },
    { key: 'out_for_delivery', label: 'Out for Delivery', icon: 'fas fa-location-arrow' },
    { key: 'delivered', label: 'Delivered', icon: 'fas fa-check-circle' },
  ];

  const getStatusIndex = (status) => {
    return statusStages.findIndex(stage => stage.key === status);
  };

  const getProgressPercentage = (status) => {
    const index = getStatusIndex(status);
    if (index === -1) return 0;
    return ((index + 1) / statusStages.length) * 100;
  };

  const getStatusColor = (status) => {
    const colorMap = {
      'pending': 'secondary',
      'processing': 'info',
      'shipped': 'info',
      'in_transit': 'warning',
      'out_for_delivery': 'warning',
      'delivered': 'success',
      'cancelled': 'danger',
    };
    return colorMap[status] || 'secondary';
  };

  useEffect(() => {
    const fetchTracking = async () => {
      try {
        const { data } = await httpService.get(`/api/order-tracking/`);
        // Find tracking for this specific order
        if (data.results) {
          const orderTracking = data.results.find(t => t.order === orderId);
          if (orderTracking) {
            setTracking(orderTracking);
          } else {
            setError('No tracking information available for this order.');
          }
        }
      } catch (ex) {
        console.error('Error fetching tracking:', ex);
        setError('Unable to load tracking information.');
      }
      setLoading(false);
    };
    fetchTracking();
  }, [orderId]);

  if (loading) {
    return <div className="text-center p-3"><i className="fas fa-spinner fa-spin"></i> Loading...</div>;
  }

  if (error) {
    return <div className="alert alert-info" role="alert">{error}</div>;
  }

  if (!tracking) {
    return <div className="alert alert-info" role="alert">Tracking information will be available soon.</div>;
  }

  const currentStatusIndex = getStatusIndex(tracking.status);
  const progressPercentage = getProgressPercentage(tracking.status);

  return (
    <Card className="mt-4 border-light shadow-sm">
      <Card.Header className="bg-light border-bottom">
        <h5 className="mb-0">
          <i className="fas fa-tracking"></i> Order Tracking
          <Badge bg={getStatusColor(tracking.status)} className="ms-2">
            {tracking.status_display}
          </Badge>
        </h5>
      </Card.Header>
      <Card.Body>
        {/* Progress Bar */}
        <div className="mb-4">
          <ProgressBar
            now={progressPercentage}
            variant={getStatusColor(tracking.status)}
            label={`${Math.round(progressPercentage)}%`}
            className="tracking-progress-bar"
          />
        </div>

        {/* Timeline */}
        <div className="order-timeline">
          {statusStages.map((stage, index) => (
            <div key={stage.key} className={`timeline-item ${index <= currentStatusIndex ? 'completed' : ''}`}>
              <div className={`timeline-marker ${tracking.status === stage.key ? 'active' : ''}`}>
                <i className={stage.icon}></i>
              </div>
              <div className="timeline-content">
                <p className="stage-label">{stage.label}</p>
                <small className="text-muted">
                  {index <= currentStatusIndex && <i className="fas fa-check"></i>}
                </small>
              </div>
            </div>
          ))}
        </div>

        {/* Tracking Details */}
        <div className="tracking-details mt-4 pt-3 border-top">
          <div className="row">
            {tracking.tracking_number && (
              <div className="col-md-6 mb-2">
                <small className="text-muted">Tracking Number</small>
                <p className="mb-0">
                  <strong>{tracking.tracking_number}</strong>
                </p>
              </div>
            )}
            {tracking.carrier && (
              <div className="col-md-6 mb-2">
                <small className="text-muted">Carrier</small>
                <p className="mb-0">
                  <strong>{tracking.carrier}</strong>
                </p>
              </div>
            )}
            {tracking.estimated_delivery && (
              <div className="col-md-6 mb-2">
                <small className="text-muted">Estimated Delivery</small>
                <p className="mb-0">
                  <strong>{new Date(tracking.estimated_delivery).toLocaleDateString()}</strong>
                </p>
              </div>
            )}
            <div className="col-md-6 mb-2">
              <small className="text-muted">Last Updated</small>
              <p className="mb-0">
                <strong>{new Date(tracking.last_updated).toLocaleString()}</strong>
              </p>
            </div>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

export default OrderTrackingTimeline;
