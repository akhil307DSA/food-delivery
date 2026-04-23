"use client";
import { useCart } from "@/context/CartContext";
import { useOrder } from "@/context/OrderContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import "./cart.css";

export default function CartPage() {
  const { items, totalItems, subtotal, deliveryFee, tax, total, updateQuantity, clearCart } = useCart();
  const { placeOrder } = useOrder();
  const router = useRouter();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [address, setAddress] = useState("");

  if (items.length === 0) {
    return (
      <div className="container section page-content empty-state">
        <div className="empty-state-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added any food yet.</p>
        <Link href="/restaurants" className="btn btn-primary mt-4">Browse Restaurants</Link>
      </div>
    );
  }

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!address) {
      alert("Please enter a delivery address");
      return;
    }
    
    setIsCheckingOut(true);
    
    // Simulate API call and payment processing delay
    setTimeout(() => {
      const order = placeOrder(
        items,
        subtotal,
        deliveryFee,
        tax,
        total,
        { address }
      );
      clearCart();
      router.push(`/track?id=${order.id}`);
    }, 1500);
  };

  const restaurantName = items[0]?.restaurantName;

  return (
    <div className="container section page-content">
      <h1 className="mb-lg">Your Order <span className="text-muted">from {restaurantName}</span></h1>
      
      <div className="cart-layout">
        <div className="cart-items-section">
          <div className="glass-card">
            {items.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">{item.image}</div>
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <span className="price">₹{item.price.toFixed(2)}</span>
                </div>
                <div className="qty-stepper">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className="cart-item-total">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
            
            <div className="cart-actions" style={{ padding: "16px", borderTop: "1px solid var(--border-subtle)" }}>
              <button className="btn btn-secondary btn-sm" onClick={clearCart}>Clear Cart</button>
            </div>
          </div>
        </div>

        <div className="cart-summary-section">
          <form className="glass-card summary-card" onSubmit={handleCheckout}>
            <h3>Order Summary</h3>
            
            <div className="summary-row">
              <span>Subtotal ({totalItems} items)</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>₹{deliveryFee.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Taxes</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            
            <div className="divider"></div>
            
            <div className="summary-row total-row">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <div className="divider"></div>

            <div className="checkout-form">
              <h4>Delivery Details</h4>
              <input 
                type="text" 
                className="input-field mb-sm" 
                placeholder="Full Name" 
                required 
              />
              <input 
                type="text" 
                className="input-field mb-sm" 
                placeholder="Phone Number" 
                required 
              />
              <textarea 
                className="input-field mb-sm" 
                placeholder="Delivery Address (Apt, Street, City)" 
                rows="3"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              ></textarea>
              
              <div className="mock-payment">
                <span className="badge badge-success mb-sm">🔒 Secure Checkout</span>
                <p className="text-muted" style={{fontSize: "0.8rem"}}>
                  This is a simulated checkout. No real payment will be processed.
                </p>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary w-100 checkout-btn"
                disabled={isCheckingOut}
              >
                {isCheckingOut ? "Processing..." : `Pay ₹${total.toFixed(2)}`}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
