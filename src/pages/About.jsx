import { Link } from 'react-router-dom';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <section className="page-header">
        <h1>About Us</h1>
        <p>The story behind the butterflies</p>
      </section>

      <section className="about-content section-container">
        <div className="about-grid">
          <div className="about-photo">
            <div className="photo-placeholder">
              <span>🦋</span>
              <p>Bekah</p>
            </div>
          </div>

          <div className="about-text">
            <h2>Meet Bekah</h2>
            <p>
              Welcome to Bekah's Butterfly Bakery! What started as a passion for baking in a
              home kitchen has blossomed into a full-fledged bakery dedicated to creating
              beautiful, delicious cakes and treats for every occasion.
            </p>
            <p>
              Bekah has always believed that a great cake should be as beautiful as it is
              delicious. Inspired by the delicate beauty of butterflies, every creation from
              our bakery is crafted with attention to detail, premium ingredients, and a whole
              lot of love.
            </p>
            <p>
              From elegant wedding cakes to fun birthday creations, custom decorated cookies
              to perfectly frosted cupcakes — we pour our hearts into every order. Each cake
              tells a story, and we'd love to help tell yours.
            </p>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="section-container">
          <h2>What Makes Us Special</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎨</div>
              <h3>Custom Designs</h3>
              <p>Every cake is uniquely designed to match your vision and celebration.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🧈</div>
              <h3>Premium Ingredients</h3>
              <p>We use only the finest butter, real vanilla, and fresh ingredients.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💜</div>
              <h3>Made with Love</h3>
              <p>Every order is baked from scratch with care and personal attention.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="section-container">
          <h2>Let's Create Something Sweet Together</h2>
          <Link to="/order" className="btn btn-primary btn-lg">Order Now</Link>
        </div>
      </section>
    </div>
  );
}
