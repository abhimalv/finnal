const collections = [
  {
    title: 'Midnight Luxe',
    description: 'Silk leather, sharp lines, elevated nightwear.',
    accent: 'Neon Black',
  },
  {
    title: 'Sunrise Runner',
    description: 'Lightweight comfort for every morning move.',
    accent: 'Warm Amber',
  },
  {
    title: 'Studio Icon',
    description: 'Street-ready style with premium cushioning.',
    accent: 'Champagne Gold',
  },
];

const products = [
  {
    name: 'Aurora Sneaker',
    price: '$178',
    label: 'Best Seller',
  },
  {
    name: 'Velvet Derby',
    price: '$220',
    label: 'Luxury Drop',
  },
  {
    name: 'Cloud Runner',
    price: '$145',
    label: 'Everyday Ease',
  },
];

const testimonials = [
  {
    quote: 'Feels like walking on clouds while turning heads everywhere I go.',
    author: 'Mina S., Creative Director',
  },
  {
    quote: 'The craftsmanship is unreal. Every step feels polished.',
    author: 'Noah K., Entrepreneur',
  },
];

export default function App() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="brand">
          <span>Stellar</span>
          <strong>Steps</strong>
        </div>
        <nav>
          <a href="#collections">Collections</a>
          <a href="#shoes">Shoes</a>
          <a href="#testimonials">Reviews</a>
        </nav>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Step into luxury</p>
            <h1>Fancy shoes designed for those who move with confidence.</h1>
            <p className="hero-description">
              Discover handcrafted silhouettes, bold textures, and curated details that make every walk feel iconic.
            </p>
            <div className="cta-group">
              <a className="btn btn-primary" href="#collections">Explore the collection</a>
              <a className="btn btn-secondary" href="#shoes">See best sellers</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="card-glow">
              <div className="shoe-card">
                <span className="badge">New Arrival</span>
                <h2>Starline Loafers</h2>
                <p>Modern polish with all-day comfort.</p>
                <strong>$199</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="collections" className="collection-grid">
          {collections.map((item) => (
            <article key={item.title} className="collection-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span>{item.accent}</span>
            </article>
          ))}
        </section>

        <section id="shoes" className="product-section">
          <div className="section-heading">
            <p>Curated Favorites</p>
            <h2>Elegant silhouettes built for modern style.</h2>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article key={product.name} className="product-card">
                <div className="product-swatch" />
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.label}</p>
                </div>
                <strong>{product.price}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="testimonials" className="testimonial-section">
          <div className="section-heading">
            <p>What our customers say</p>
            <h2>Shoes that feel premium from the first step.</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <blockquote key={item.author} className="testimonial-card">
                <p>“{item.quote}”</p>
                <footer>{item.author}</footer>
              </blockquote>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Stellar Steps. Crafted for style, built for comfort.</p>
      </footer>
    </div>
  );
}
