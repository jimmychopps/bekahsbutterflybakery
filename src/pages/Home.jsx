import { Link } from 'react-router-dom';
import CakeCard from '../components/CakeCard';
import { featuredCakes } from '../data/cakes';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-butterfly">🦋</div>
          <h1>Bekah's Butterfly Bakery</h1>
          <p className="hero-tagline">Where every cake is a work of art</p>
          <p className="hero-subtitle">
            Handcrafted cakes, cupcakes, and cookies made with love and a sprinkle of magic.
          </p>
          <div className="hero-buttons">
            <Link to="/order" className="btn btn-primary">Order Now</Link>
            <Link to="/menu" className="btn btn-outline">View Menu</Link>
          </div>
        </div>
        <div className="hero-decoration">
          <span className="floating-butterfly b1">🦋</span>
          <span className="floating-butterfly b2">🦋</span>
          <span className="floating-butterfly b3">🦋</span>
        </div>
      </section>

      {/* About Blurb */}
      <section className="home-about">
        <div className="section-container">
          <h2>Welcome to Our Bakery</h2>
          <p>
            At Bekah's Butterfly Bakery, every creation is baked from scratch with the finest
            ingredients and decorated with care. Whether you're celebrating a birthday, planning
            a wedding, or just want to treat yourself, we have something sweet waiting for you.
          </p>
          <Link to="/about" className="text-link">Learn more about us →</Link>
        </div>
      </section>

      {/* Featured Cakes */}
      <section className="home-featured">
        <div className="section-container">
          <h2>Featured Treats</h2>
          <div className="featured-grid">
            {featuredCakes.map((cake) => (
              <CakeCard
                key={cake.name}
                name={cake.name}
                description={cake.description}
                price={cake.price}
                image={cake.image}
                linkTo="/menu"
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="home-cta">
        <div className="section-container">
          <h2>Ready to Order?</h2>
          <p>Let us create the perfect treat for your next occasion!</p>
          <Link to="/order" className="btn btn-primary btn-lg">Place Your Order</Link>
        </div>
      </section>
    </div>
  );
}
