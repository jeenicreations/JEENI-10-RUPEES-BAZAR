import React from 'react';
import { Building2, Instagram, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import { BRAND } from '../constants/brand';

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Reach out directly to {BRAND.name} in {BRAND.location} for orders, stock inquiries,
            and delivery updates.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 960 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 24,
            }}
          >
            <div className="card">
              <span className="section-kicker">Official Store Details</span>
              <h2 style={{ fontSize: '1.6rem', marginBottom: 20 }}>{BRAND.name}</h2>

              <div style={{ display: 'grid', gap: 18 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div className="trust-icon" style={{ marginBottom: 0 }}>
                    <Building2 size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>
                      Company Name
                    </div>
                    <strong>{BRAND.name}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div className="trust-icon" style={{ marginBottom: 0 }}>
                    <User size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>
                      Founder
                    </div>
                    <strong>{BRAND.founder}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div className="trust-icon" style={{ marginBottom: 0 }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>
                      Location
                    </div>
                    <strong>{BRAND.location}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div className="trust-icon" style={{ marginBottom: 0 }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 600 }}>
                      WhatsApp
                    </div>
                    <strong>{BRAND.whatsappDisplay}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="card"
              style={{
                background: 'linear-gradient(145deg, #fff7ed 0%, #ffffff 100%)',
                borderColor: '#fed7aa',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <div>
                <span className="section-kicker">Instant Connect</span>
                <h2 style={{ fontSize: '1.55rem', marginBottom: 10 }}>
                  Order &amp; Connect Directly
                </h2>
                <p style={{ color: '#4b5563', margin: 0 }}>
                  Have questions about your order, bulk quantities, or delivery charges? Message
                  us directly on WhatsApp or follow our official Instagram page.
                </p>
              </div>

              <div style={{ display: 'grid', gap: 12 }}>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  style={{ padding: '14px 20px' }}
                >
                  <MessageCircle size={20} />
                  <span>WhatsApp Contact ({BRAND.whatsappDisplay})</span>
                </a>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-instagram"
                  style={{ borderRadius: 10, padding: '14px 20px' }}
                >
                  <Instagram size={20} />
                  <span>Instagram Follow</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
