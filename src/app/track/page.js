"use client";
import { useOrder } from "@/context/OrderContext";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import "./track.css";

export default function TrackOrderPage() {
  const { orders, ORDER_STAGES } = useOrder();
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id");
  const [activeOrder, setActiveOrder] = useState(null);

  useEffect(() => {
    if (idParam) {
      const found = orders.find(o => o.id === idParam);
      if (found) setActiveOrder(found);
    } else if (orders.length > 0) {
      // Default to most recent order
      setActiveOrder(orders[0]);
    }
  }, [idParam, orders]);

  if (orders.length === 0) {
    return (
      <div className="container section page-content empty-state">
        <div className="empty-state-icon">📍</div>
        <h2>No Active Orders</h2>
        <p>You haven't placed any orders yet.</p>
        <Link href="/restaurants" className="btn btn-primary mt-4">Order Food</Link>
      </div>
    );
  }

  if (!activeOrder) return null;

  const currentStageIndex = activeOrder.status;

  return (
    <div className="container section page-content">
      <div className="track-header">
        <h1>Order Tracking</h1>
        <div className="badge badge-accent">Order #{activeOrder.id}</div>
      </div>

      <div className="track-layout">
        {/* Tracking Timeline */}
        <div className="glass-card track-timeline-card">
          <div className="est-delivery">
            <p className="text-muted">Estimated Delivery</p>
            <h2>{activeOrder.estimatedDelivery}</h2>
            <div className="progress-bar-container">
              <div 
                className="progress-bar-fill"
                style={{ width: `${(currentStageIndex / (ORDER_STAGES.length - 1)) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="timeline">
            {ORDER_STAGES.map((stage, index) => {
              const isCompleted = index <= currentStageIndex;
              const isCurrent = index === currentStageIndex;
              
              return (
                <div key={stage.key} className={`timeline-item ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}>
                  <div className="timeline-icon">{stage.icon}</div>
                  <div className="timeline-content">
                    <h4>{stage.label}</h4>
                    <p>{stage.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Details & Map Mock */}
        <div className="track-details-col">
          {/* Mock Map */}
          <div className="glass-card map-mock">
            <div className="map-content">
              {currentStageIndex >= 3 ? (
                <>
                  <div className="map-pin rider animate-bounce">🛵</div>
                  <div className="map-pin home">🏠</div>
                  <div className="map-route"></div>
                </>
              ) : (
                <div className="map-pin restaurant">🏪</div>
              )}
            </div>
            <div className="map-overlay">
              <span>{currentStageIndex >= 3 ? "Rider on the way" : "Preparing at restaurant"}</span>
            </div>
          </div>

          {/* Rider Info (shows when picked up) */}
          {currentStageIndex >= 3 && (
            <div className="glass-card rider-card animate-fade-in-up">
              <div className="rider-avatar">{activeOrder.rider.avatar}</div>
              <div className="rider-info">
                <h4>{activeOrder.rider.name}</h4>
                <p>Your Delivery Partner</p>
              </div>
              <button className="btn btn-icon btn-secondary">📞</button>
            </div>
          )}

          {/* Order Details Summary */}
          <div className="glass-card order-summary-mini">
            <h3>{activeOrder.restaurantName}</h3>
            <p className="text-muted mb-sm">{activeOrder.items.length} items</p>
            <div className="divider"></div>
            {activeOrder.items.map(item => (
              <div key={item.id} className="mini-item">
                <span>{item.quantity}x {item.name}</span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="divider"></div>
            <div className="mini-total">
              <span>Total</span>
              <span>₹{activeOrder.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
