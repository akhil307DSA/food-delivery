import Link from "next/link";
import { getFeaturedRestaurants } from "@/data/restaurants";
import "./page.css";

export default function Home() {
  const featured = getFeaturedRestaurants();

  return (
    <>
      <section className="hero">
        <div className="hero-content container">
          <div className="hero-text animate-fade-in-up">
            <div className="badge badge-primary" style={{ marginBottom: "1rem" }}>
              🚀 Fastest Delivery in Town
            </div>
            <h1 className="hero-title">
              Cravings <br /> Delivered <span className="highlight">Hot & Fresh</span>
            </h1>
            <p className="hero-desc">
              Discover local favorites and national treasures. Your next incredible meal is just a few clicks away.
            </p>
            
            <div className="hero-search glass-card">
              <span className="search-icon">📍</span>
              <input type="text" placeholder="Enter your delivery address..." className="hero-input" />
              <Link href="/restaurants" className="btn btn-primary">Find Food</Link>
            </div>
            
            <div className="hero-stats">
              <div className="stat">
                <strong>500+</strong><span>Restaurants</span>
              </div>
              <div className="stat">
                <strong>30m</strong><span>Avg Delivery</span>
              </div>
              <div className="stat">
                <strong>99%</strong><span>Happy Customers</span>
              </div>
            </div>
          </div>
          
          <div className="hero-visual animate-fade-in">
            <div className="floating-card c1">
              <span className="emoji">🍔</span>
              <div>
                <strong>Burger Palace</strong>
                <small>On the way • 12 mins</small>
              </div>
            </div>
            <div className="floating-card c2">
              <span className="emoji">🍕</span>
              <div>
                <strong>Pizza Artisan</strong>
                <small>Delivered just now</small>
              </div>
            </div>
            <div className="main-image-placeholder">
              <div className="blob"></div>
              <span className="giant-emoji">🛵</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-header">
          <h2>Featured & Popular</h2>
          <Link href="/restaurants" className="btn btn-secondary btn-sm">View All</Link>
        </div>

        <div className="grid grid-3 stagger-children">
          {featured.map((restaurant) => (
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
                  <span>🛵 ₹{restaurant.deliveryFee} fee</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="how-it-works section">
        <div className="container">
          <h2 className="text-center">How It Works</h2>
          <p className="text-center section-sub">Get your favorite food in 3 simple steps</p>
          
          <div className="grid grid-3 steps-grid">
            <div className="step-card">
              <div className="step-icon">1️⃣</div>
              <h3>Choose Restaurant</h3>
              <p>Browse menus from hundreds of top-rated local restaurants.</p>
            </div>
            <div className="step-card">
              <div className="step-icon">2️⃣</div>
              <h3>Place Order</h3>
              <p>Add items to your cart, customize them, and checkout securely.</p>
            </div>
            <div className="step-card">
              <div className="step-icon">3️⃣</div>
              <h3>Track & Enjoy</h3>
              <p>Track your delivery in real-time and enjoy your hot meal.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
