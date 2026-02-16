import { useState } from 'react';
import './Order.css';

export default function Order() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    productType: '',
    size: '',
    date: '',
    instructions: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Order Request - ${formData.productType}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Product: ${formData.productType}\n` +
      `Size/Quantity: ${formData.size}\n` +
      `Preferred Date: ${formData.date}\n` +
      `Special Instructions: ${formData.instructions}`
    );
    window.location.href = `mailto:hello@bekahsbutterflybakery.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="order-page">
        <section className="page-header">
          <h1>Order Placed!</h1>
          <p>Your email client should have opened with your order details</p>
        </section>
        <div className="section-container order-success">
          <div className="success-icon">🦋</div>
          <h2>Thank You!</h2>
          <p>
            Your order request has been prepared. If your email client didn't open automatically,
            please email us directly at <strong>hello@bekahsbutterflybakery.com</strong> with your order details.
          </p>
          <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
            Place Another Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-page">
      <section className="page-header">
        <h1>Place an Order</h1>
        <p>Fill out the form below and we'll get back to you within 24 hours</p>
      </section>

      <section className="section-container">
        <form className="order-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Jane Smith"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="jane@example.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(555) 123-4567"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="productType">Product Type *</label>
              <select
                id="productType"
                name="productType"
                value={formData.productType}
                onChange={handleChange}
                required
              >
                <option value="">Select a product...</option>
                <option value="Birthday Cake">Birthday Cake</option>
                <option value="Wedding Cake">Wedding Cake</option>
                <option value="Cupcakes">Cupcakes</option>
                <option value="Custom Cake">Custom Cake</option>
                <option value="Custom Decorated Cookies">Custom Decorated Cookies</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="size">Size / Servings / Quantity *</label>
              <input
                type="text"
                id="size"
                name="size"
                value={formData.size}
                onChange={handleChange}
                required
                placeholder="e.g., 12 servings, 2 dozen"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="date">Preferred Pickup/Delivery Date *</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="instructions">Special Instructions / Custom Design Notes</label>
            <textarea
              id="instructions"
              name="instructions"
              value={formData.instructions}
              onChange={handleChange}
              rows={5}
              placeholder="Tell us about your dream cake! Colors, themes, flavors, allergies..."
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg">
            Submit Order Request
          </button>
        </form>
      </section>
    </div>
  );
}
