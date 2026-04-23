"use client";
import { createContext, useContext, useState, useCallback } from "react";

const OrderContext = createContext();

const ORDER_STAGES = [
  { key: "confirmed", label: "Order Confirmed", icon: "✅", description: "Your order has been received" },
  { key: "preparing", label: "Preparing", icon: "👨‍🍳", description: "The restaurant is preparing your food" },
  { key: "ready", label: "Ready for Pickup", icon: "📦", description: "Your order is ready and waiting for the rider" },
  { key: "picked", label: "Picked Up", icon: "🏍️", description: "Your rider has picked up the order" },
  { key: "nearby", label: "Almost There", icon: "📍", description: "Your rider is nearby" },
  { key: "delivered", label: "Delivered", icon: "🎉", description: "Enjoy your meal!" },
];

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);

  const placeOrder = useCallback((cartItems, subtotal, deliveryFee, tax, total, deliveryInfo) => {
    const order = {
      id: "ORD-" + Date.now().toString(36).toUpperCase(),
      items: cartItems,
      subtotal,
      deliveryFee,
      tax,
      total,
      deliveryInfo,
      restaurantName: cartItems[0]?.restaurantName || "Restaurant",
      status: 0, // index into ORDER_STAGES
      createdAt: new Date().toISOString(),
      estimatedDelivery: "30-40 min",
      rider: {
        name: "Rahul S.",
        phone: "+91 98765 43210",
        avatar: "🏍️",
      },
    };
    setOrders((prev) => [order, ...prev]);
    setCurrentOrder(order);

    // Simulate order progress
    let stage = 0;
    const interval = setInterval(() => {
      stage++;
      if (stage >= ORDER_STAGES.length) {
        clearInterval(interval);
        return;
      }
      setCurrentOrder((prev) => (prev && prev.id === order.id ? { ...prev, status: stage } : prev));
      setOrders((prev) =>
        prev.map((o) => (o.id === order.id ? { ...o, status: stage } : o))
      );
    }, 5000); // advance every 5 seconds for demo

    return order;
  }, []);

  return (
    <OrderContext.Provider
      value={{ orders, currentOrder, setCurrentOrder, placeOrder, ORDER_STAGES }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrder must be used within OrderProvider");
  return context;
}
