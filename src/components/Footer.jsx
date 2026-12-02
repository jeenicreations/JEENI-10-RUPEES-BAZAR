import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { BRAND } from '../constants/brand';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div className="brand-badge">₹10</div>
              <div>
                <h3 style={{ color: '#fff', fontSize: '1.05rem' }}>{BRAND.name}</h3>
                <span style={{ color: '#fb923c', fontSize: '0.78rem', fontWeight: 700 }}>
                  "{BRAND.tagline}"
                </span>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', color: '#9ca3af', margin: '0 0 12px' }}>
              Your trusted Indian daily essentials store where every selected item is priced at
              just ₹10.
            </p>
            <p style={{ fontSize: '0.86rem', color: '#d1d5db', margin: 0 }}>
              <strong>Founder:</strong> {BRAND.founder}
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/shop">Shop</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/cart">Shopping Cart</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Customer Policies</h4>
            <ul className="footer-links">
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
              </li>
              <li>
                <Link to="/return-policy">Return Policy</Link>
              </li>
              <li>
                <Link to="/shipping-policy">Shipping Policy</Link>
              </li>
              <li>
                <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <ShieldCheck size={14} /> Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Connect With Us</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <MapPin size={16} color="#fb923c" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{BRAND.location}</span>
              </li>
              <li>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <MessageCircle size={16} color="#4ade80" />
                  <span>WhatsApp: {BRAND.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <Instagram size={16} color="#fb7185" />
                  <span>Instagram: Follow Us</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {BRAND.name}. Founded by {BRAND.founder}.
          </span>
          <span>{BRAND.location} &bull; Everything Just ₹10</span>
        </div>
      </div>
    </footer>
  );
}
