import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeIndianRupee,
  Instagram,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { BRAND } from '../constants/brand';
import { useStore } from '../context/StoreContext';

export default function HomePage() {
  const { products, settings } = useStore();
  const previewProducts = products.slice(0, 4);

  const scrollToFeatured = () => {
    const el = document.getElementById('featured-products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="hero-bg-orb hero-orb-1" />
        <div className="hero-bg-orb hero-orb-2" />

        <div className="container hero-grid">
          <div>
            <Link to="/about" className="founder-top-card">
              <img
                src="/images/founder.jpg"
                alt={`Founder ${BRAND.founder}`}
                className="founder-top-avatar"
              />
              <div className="founder-top-meta">
                <span className="founder-top-role">Founder &bull; {BRAND.name}</span>
                <strong className="founder-top-name">{BRAND.founder}</strong>
                <span className="founder-top-place">{BRAND.location}</span>
              </div>
            </Link>

            <div className="hero-pill" style={{ display: 'table' }}>
              <Sparkles size={15} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              <span>{BRAND.tagline}</span>
            </div>

            <h1 className="hero-title">EVERYTHING JUST ₹10!</h1>
            <p className="hero-subtitle">
              Your Daily Essentials at Just Ten Rupees. Smart, reliable everyday products in
              original packaging delivered right from Ongole.
            </p>

            <div className="hero-cta-row">
              <Link to="/shop" className="btn hero-btn-white">
                <span>SHOP NOW</span>
                <ArrowRight size={18} />
              </Link>
              <button
                type="button"
                className="btn btn-outline-white"
                onClick={scrollToFeatured}
              >
                <span>EXPLORE PRODUCTS</span>
              </button>
            </div>

            <div className="hero-metrics">
              <div className="hero-metric-card">
                <strong>₹10 Flat</strong>
                <span>Every item just ten rupees</span>
              </div>
              <div className="hero-metric-card">
                <strong>8 Essentials</strong>
                <span>Curated daily-use items</span>
              </div>
              <div className="hero-metric-card">
                <strong>WhatsApp</strong>
                <span>Fast direct order support</span>
              </div>
            </div>
          </div>

          <div className="hero-showcase" aria-label="Featured ₹10 Essentials Preview">
            <div className="hero-showcase-header">
              <span>DAILY ESSENTIALS PICK</span>
              <span className="hero-price-stamp">ALL AT ₹10</span>
            </div>

            <div className="hero-mini-grid">
              {previewProducts.map((item) => (
                <Link key={item.id} to="/shop" className="hero-mini-item">
                  <div className="hero-mini-img-wrap">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="hero-mini-name">{item.name}</div>
                  <span className="hero-mini-price">₹{item.price} ONLY</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="offer-banner-section">
        <div className="container">
          <div className="offer-banner">
            <div>
              <div className="offer-tag">
                <BadgeIndianRupee size={14} />
                <span>SPECIAL ₹10 STORE OFFER</span>
              </div>
              <h2>ALL SELECTED PRODUCTS JUST ₹10</h2>
              <p>SHOP MORE. SAVE MORE.</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/shop" className="btn btn-primary">
                <span>Browse All 8 Products</span>
                <ArrowRight size={17} />
              </Link>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={17} />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products (All 8 Products) */}
      <section id="featured-products" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Featured Products</span>
            <h2 className="section-title">All 8 Daily Essentials — ₹10 Each</h2>
            <p className="section-desc">
              Clean, original packaging and honest ₹10 pricing on every single product. Select
              your quantities and order directly via checkout &amp; WhatsApp.
            </p>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Shopping Highlights */}
      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="trust-grid">
            <div className="trust-card">
              <div className="trust-icon">
                <PackageCheck size={22} />
              </div>
              <h3>Original Brand Packs</h3>
              <p>
                Recognizable original packaging for Parachute, POND&apos;S, Himalaya, and
                trusted daily essentials.
              </p>
            </div>

            <div className="trust-card">
              <div className="trust-icon">
                <BadgeIndianRupee size={22} />
              </div>
              <h3>Transparent ₹10 Pricing</h3>
              <p>
                Every item in our catalog is priced at just ₹10, with delivery charges (₹
                {settings.deliveryCharge}) clearly shown at checkout.
              </p>
            </div>

            <div className="trust-card">
              <div className="trust-icon">
                <MessageCircle size={22} />
              </div>
              <h3>Direct WhatsApp Confirmation</h3>
              <p>
                Orders are verified personally by our team on {BRAND.whatsappDisplay} before
                confirmation and dispatch.
              </p>
            </div>

            <div className="trust-card">
              <div className="trust-icon">
                <ShieldCheck size={22} />
              </div>
              <h3>Ongole Local Trust</h3>
              <p>
                Founded by {BRAND.founder} in {BRAND.location} with a mission for smart,
                affordable shopping.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Integration Section */}
      <section className="instagram-section">
        <div className="container">
          <div className="instagram-card">
            <div className="instagram-icon-badge">
              <Instagram size={30} />
            </div>
            <span className="section-kicker">Social Community</span>
            <h2 className="section-title" style={{ marginBottom: 10 }}>
              FOLLOW US ON INSTAGRAM
            </h2>
            <p
              style={{
                color: '#4b5563',
                fontSize: '1.05rem',
                maxWidth: 540,
                margin: '0 auto 24px',
              }}
            >
              Stay connected with JEENI 10 RUPEES BAZAAR. Get restock alerts, daily ₹10
              shopping updates, and store announcements.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-instagram"
              >
                <Instagram size={20} />
                <span>Follow Instagram</span>
              </a>
              <Link to="/contact" className="btn btn-secondary">
                <Truck size={18} />
                <span>Contact Store</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
