import './Experiment1.css'

// ── Info Section ──────────────────────────────────────────────
function InfoSection() {
  return (
    <div className="info-grid">
      <div className="info-card">
        <h3>🎯 Aim</h3>
        <p>To create a reusable <strong>ProductCard</strong> component that displays product information using React props.</p>
      </div>
      <div className="info-card">
        <h3>📋 Objectives</h3>
        <ul>
          <li>Design a responsive product card</li>
          <li>Implement props for dynamic data</li>
          <li>Style with modern CSS techniques</li>
          <li>Display stock status visually</li>
        </ul>
      </div>
      <div className="info-card">
        <h3>💻 Requirements</h3>
        <p><strong>Software:</strong> VS Code, React 18+, Chrome DevTools</p>
        <p><strong>Hardware:</strong> i3+ CPU, 4GB RAM</p>
      </div>
      <div className="info-card">
        <h3>📖 About</h3>
        <p>Demonstrates component-based architecture in React, prop passing, and conditional rendering.</p>
      </div>
    </div>
  )
}

// ── ProductCard Component ─────────────────────────────────────
function ProductCard({ name, price, category, rating, stock, image, description }) {
  const inStock = stock > 0
  const stars = Math.round(rating)

  return (
    <div className="product-card">
      <div className="card-image">
        <span className="card-emoji">{image}</span>
        <span className={`stock-badge ${inStock ? 'in-stock' : 'out-stock'}`}>
          {inStock ? `${stock} left` : 'Out of Stock'}
        </span>
      </div>
      <div className="card-body">
        <span className="card-category">{category}</span>
        <h3 className="card-name">{name}</h3>
        <p className="card-desc">{description}</p>
        <div className="card-rating">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={i < stars ? 'star filled' : 'star'}>★</span>
          ))}
          <span className="rating-num">{rating}</span>
        </div>
        <div className="card-footer">
          <span className="card-price">₹{price.toLocaleString()}</span>
          <button className={`add-btn ${!inStock ? 'disabled' : ''}`} disabled={!inStock}>
            {inStock ? 'Add to Cart' : 'Notify Me'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Products Data ─────────────────────────────────────────────
const products = [
  { id: 1, name: 'Wireless Headphones', price: 4999, category: 'Electronics', rating: 4.5, stock: 12, image: '🎧', description: 'Premium audio with active noise cancellation and 30hr battery life.' },
  { id: 2, name: 'Mechanical Keyboard', price: 8500, category: 'Peripherals', rating: 4.8, stock: 3, image: '⌨️', description: 'RGB backlit, tactile switches, compact TKL layout for productivity.' },
  { id: 3, name: 'USB-C Hub 7-in-1', price: 2299, category: 'Accessories', rating: 4.2, stock: 0, image: '🔌', description: 'Expand your ports with HDMI 4K, USB 3.0, SD card reader and more.' },
  { id: 4, name: 'Webcam 1080p', price: 3799, category: 'Electronics', rating: 4.0, stock: 8, image: '📷', description: 'Full HD autofocus webcam ideal for meetings and content creation.' },
  { id: 5, name: 'Desk Lamp LED', price: 1599, category: 'Accessories', rating: 4.6, stock: 20, image: '💡', description: 'Adjustable color temp, USB charging port, touch dimmer control.' },
  { id: 6, name: 'Mouse Pad XL', price: 899, category: 'Peripherals', rating: 4.3, stock: 0, image: '🖱️', description: 'Extended 900×400mm surface with stitched edges and non-slip base.' },
]

export default function Experiment1() {
  return (
    <div className="exp1">
      <InfoSection />
      <div className="output-section">
        <h2 className="output-heading">
          <span className="tag">&lt;ProductCard /&gt;</span> Output
        </h2>
        <div className="products-grid">
          {products.map(p => <ProductCard key={p.id} {...p} />)}
        </div>
      </div>
    </div>
  )
}
