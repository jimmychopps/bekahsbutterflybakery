import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/cakes';
import './Menu.css';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const selected = categories.find((c) => c.id === selectedCategory);

  return (
    <div className="menu-page">
      <section className="page-header">
        <h1>Our Menu</h1>
        <p>Browse our selection of handcrafted treats</p>
      </section>

      {!selectedCategory ? (
        <section className="menu-categories section-container">
          <div className="category-grid">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className="category-card"
                onClick={() => setSelectedCategory(cat.id)}
              >
                <div className="category-image">
                  <img src={cat.image} alt={cat.name} />
                </div>
                <h3>{cat.name}</h3>
                <p>{cat.description}</p>
                <span className="category-price">Starting at ${cat.startingPrice}</span>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className="menu-detail section-container">
          <button className="back-btn" onClick={() => setSelectedCategory(null)}>
            ← Back to Categories
          </button>
          <h2>{selected.name}</h2>
          <p className="detail-description">{selected.description}</p>

          <div className="items-list">
            {selected.items.map((item) => (
              <div key={item.name} className="menu-item">
                <div className="menu-item-info">
                  <h4>{item.name}</h4>
                  <span className="servings">Serves: {item.servings}</span>
                </div>
                <span className="menu-item-price">
                  {item.price ? `$${item.price}` : 'Contact for pricing'}
                </span>
              </div>
            ))}
          </div>

          <div className="menu-cta">
            <Link to="/order" className="btn btn-primary">Order from this category</Link>
          </div>
        </section>
      )}
    </div>
  );
}
