"use client";
import { useParams } from "next/navigation";
import { getRestaurant } from "@/data/restaurants";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import "./menu.css";

export default function RestaurantMenuPage() {
  const { id } = useParams();
  const restaurant = getRestaurant(id);
  const { addItem, items } = useCart();

  if (!restaurant) {
    return (
      <div className="container section page-content empty-state">
        <div className="empty-state-icon">🚫</div>
        <h2>Restaurant not found</h2>
        <Link href="/restaurants" className="btn btn-primary mt-4">Back to Restaurants</Link>
      </div>
    );
  }

  // Group menu by category
  const categories = {};
  restaurant.menu.forEach(item => {
    if (!categories[item.category]) categories[item.category] = [];
    categories[item.category].push(item);
  });

  return (
    <div className="page-content">
      {/* Restaurant Header */}
      <div className="restaurant-header" style={{ background: restaurant.gradient }}>
        <div className="container header-content">
          <div className="header-emoji">{restaurant.image}</div>
          <div className="header-info">
            <h1>{restaurant.name}</h1>
            <p className="header-cuisine">{restaurant.cuisine}</p>
            <div className="header-stats">
              <span className="badge badge-accent">⭐ {restaurant.rating} ({restaurant.reviews}+)</span>
              <span className="badge badge-primary">🕒 {restaurant.deliveryTime}</span>
              <span className="badge badge-success">🛵 ₹{restaurant.deliveryFee} Delivery</span>
              <span className="badge badge-success">💰 Min ₹{restaurant.minOrder}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div className="container section menu-container">
        <div className="menu-sidebar">
          <div className="glass-card sidebar-nav">
            <h3>Categories</h3>
            <ul>
              {Object.keys(categories).map(cat => (
                <li key={cat}>
                  <a href={`#cat-${cat}`}>{cat}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="menu-content">
          {Object.entries(categories).map(([category, itemsData]) => (
            <div key={category} id={`cat-${category}`} className="menu-category">
              <h2 className="category-title">{category}</h2>
              <div className="grid grid-2">
                {itemsData.map(item => {
                  const cartItem = items.find(i => i.id === item.id);
                  const qty = cartItem ? cartItem.quantity : 0;
                  
                  return (
                    <div key={item.id} className="menu-item glass-card">
                      <div className="item-details">
                        <div className="item-title-row">
                          <h4>{item.name}</h4>
                          {item.popular && <span className="badge badge-accent" style={{fontSize: '0.65rem'}}>Popular</span>}
                        </div>
                        <p className="item-desc">{item.description}</p>
                        <div className="item-bottom">
                          <span className="price">₹{item.price.toFixed(2)}</span>
                          <button 
                            className="btn btn-primary btn-sm add-btn"
                            onClick={() => addItem(item, restaurant)}
                          >
                            {qty > 0 ? `Added (${qty})` : "+ Add"}
                          </button>
                        </div>
                      </div>
                      <div className="item-image-box">
                        <span className="item-emoji">{item.image}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
