import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, ShoppingCart, X } from 'lucide-react';
import { BRAND } from '../constants/brand';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const { totalQuantity, setCartOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Home', end: true },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <div className="top-strip">
        {BRAND.concept} &bull; {BRAND.tagline} &bull; {BRAND.location}
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
            <div className="brand-badge" aria-hidden="true">
              ₹10
            </div>
            <div className="brand-text-wrap">
              <span className="brand-title">{BRAND.name}</span>
              <span className="brand-sub">{BRAND.tagline}</span>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link
              to="/about"
              className="header-founder-chip"
              title={`Founder: ${BRAND.founder}`}
            >
              <img src="/images/founder.jpg" alt={`Founder ${BRAND.founder}`} />
              <span>Founder: {BRAND.founder}</span>
            </Link>

            <button
              type="button"
              className="cart-btn"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping cart with ${totalQuantity} items`}
            >
              <ShoppingCart size={20} color="#ea580c" />
              <span>Cart</span>
              <span className="cart-count">{totalQuantity}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-nav-panel${mobileOpen ? ' open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/cart"
            className="nav-link"
            onClick={() => setMobileOpen(false)}
          >
            <ShoppingBag size={16} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
            View Full Cart ({totalQuantity})
          </Link>
        </div>
      </header>
    </>
  );
}
