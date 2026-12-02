import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, HeartHandshake, MapPin, ShieldCheck, User } from 'lucide-react';
import { BRAND } from '../constants/brand';

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>ABOUT JEENI 10 RUPEES BAZAAR</h1>
          <p>{BRAND.tagline} &bull; {BRAND.location}</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: 28 }}>
          <div
            className="card"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 28,
              alignItems: 'center',
            }}
          >
            <div>
              <span className="section-kicker">Our Story &amp; Mission</span>
              <h2 style={{ fontSize: '1.8rem', marginBottom: 14 }}>
                Welcome to {BRAND.name}!
              </h2>
              <p style={{ color: '#374151', marginBottom: 12 }}>
                We believe that everyday essentials should be affordable and accessible to
                everyone.
              </p>
              <p style={{ color: '#374151', marginBottom: 12 }}>
                Our mission is to provide selected daily-use products at just ₹10 each.
              </p>
              <p style={{ color: '#374151', marginBottom: 20 }}>
                Founded by <strong>{BRAND.founder}</strong>, {BRAND.name} aims to make everyday
                shopping simple, affordable and convenient.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link to="/shop" className="btn btn-primary">
                  <span>Explore All 8 Products</span>
                  <ArrowRight size={17} />
                </Link>
                <Link to="/contact" className="btn btn-secondary">
                  <span>Contact Our Store</span>
                </Link>
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)',
                border: '1px solid #fed7aa',
                borderRadius: 20,
                padding: 26,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  marginBottom: 20,
                  paddingBottom: 16,
                  borderBottom: '1px solid #fed7aa',
                }}
              >
                <img
                  src="/images/founder.jpg"
                  alt={`Founder ${BRAND.founder}`}
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    border: '3px solid #ff6b00',
                    flexShrink: 0,
                    boxShadow: '0 8px 20px rgba(234, 88, 12, 0.22)',
                  }}
                />
                <div>
                  <span
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: '#ea580c',
                    }}
                  >
                    Founder
                  </span>
                  <h3 style={{ margin: '2px 0 4px', color: '#111827', fontSize: '1.2rem' }}>
                    {BRAND.founder}
                  </h3>
                  <span style={{ fontSize: '0.84rem', color: '#4b5563' }}>{BRAND.location}</span>
                </div>
              </div>

              <h3 style={{ marginBottom: 16, color: '#c2410c' }}>Company Details</h3>
              <div style={{ display: 'grid', gap: 14 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Award size={20} color="#ea580c" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>
                      Brand Name
                    </div>
                    <strong>{BRAND.name}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <User size={20} color="#ea580c" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>
                      Founder
                    </div>
                    <strong>{BRAND.founder}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <MapPin size={20} color="#ea580c" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>
                      Location
                    </div>
                    <strong>{BRAND.location}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <HeartHandshake
                    size={20}
                    color="#ea580c"
                    style={{ flexShrink: 0, marginTop: 2 }}
                  />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>
                      Tagline
                    </div>
                    <strong>Small Price. Smart Shopping.</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="trust-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            <div className="trust-card">
              <div className="trust-icon">
                <ShieldCheck size={22} />
              </div>
              <h3>Genuine Everyday Packs</h3>
              <p>
                Every item in our curated 8-product range comes in authentic, recognizable
                packaging.
              </p>
            </div>
            <div className="trust-card">
              <div className="trust-icon">
                <Award size={22} />
              </div>
              <h3>Flat ₹10 Value</h3>
              <p>
                No hidden markups on product prices — every listed item is strictly ₹10 ONLY.
              </p>
            </div>
            <div className="trust-card">
              <div className="trust-icon">
                <HeartHandshake size={22} />
              </div>
              <h3>Personal Customer Care</h3>
              <p>
                Every WhatsApp order is personally checked and confirmed by our Ongole team.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
