"use client";
import { useState } from "react";
import Link from "next/link";
import { searchRestaurants, restaurants } from "@/data/restaurants";
import "../page.css"; // Reuse card styles

export default function RestaurantsPage() {
  const [query, setQuery] = useState("");
  const filtered = query ? searchRestaurants(query) : restaurants;

  return (
    <div className="container section page-content">
      <div className="section-header" style={{ flexDirection: "column", alignItems: "flex-start", gap: "1rem" }}>
        <h1>All Restaurants</h1>
        <div className="hero-search glass-card" style={{ margin: 0, width: "100%", maxWidth: "600px" }}>
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search for restaurants, cuisines, or dishes..."
            className="hero-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-4 stagger-children">
          {filtered.map((restaurant) => (
            <Link href={`/restaurants/${restaurant.id}`} key={restaurant.id} className="restaurant-card glass-card">
              <div className="card-image" style={{ background: restaurant.gradient }}>
                <span className="card-emoji">{restaurant.image}</span>
                <div className="card-tags">
                  {restaurant.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="card-content">
                <div className="card-title-row">
                  <h3>{restaurant.name}</h3>
                  <div className="rating">
                    <span>⭐</span> {restaurant.rating}
                  </div>
                </div>
                <p className="card-cuisine">{restaurant.cuisine}</p>
                <div className="card-meta">
                  <span>🕒 {restaurant.deliveryTime}</span>
                  <span>🛵 ₹{restaurant.deliveryFee}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-state glass-card">
          <div className="empty-state-icon">🍽️</div>
          <h2>No restaurants found</h2>
          <p>Try searching for something else like "pizza" or "sushi".</p>
          <button className="btn btn-primary mt-4" onClick={() => setQuery("")}>Clear Search</button>
        </div>
      )}
    </div>
  );
}
