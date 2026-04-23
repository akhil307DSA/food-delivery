"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-inner container">
        <Link href="/" className="navbar-logo" id="navbar-logo">
          <span className="logo-icon">🐼</span>
          <span className="logo-text">Foodpanda</span>
        </Link>

        <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <Link href="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            <span className="nav-icon">🏠</span> Home
          </Link>
          <Link href="/restaurants" className="nav-link" onClick={() => setMenuOpen(false)}>
            <span className="nav-icon">🍽️</span> Restaurants
          </Link>
          <Link href="/track" className="nav-link" onClick={() => setMenuOpen(false)}>
            <span className="nav-icon">📍</span> Track Order
          </Link>
        </div>

        <div className="navbar-actions">
          <Link href="/cart" className="cart-btn" id="cart-button">
            <span className="cart-icon">🛒</span>
            {totalItems > 0 && (
              <span className="cart-badge" key={totalItems}>
                {totalItems}
              </span>
            )}
          </Link>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            id="menu-toggle"
          >
            <span className={`hamburger ${menuOpen ? "active" : ""}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
