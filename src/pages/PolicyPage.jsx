import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '../constants/brand';

const POLICIES = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: `How ${BRAND.name} handles your order and contact information.`,
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you place an order, we collect your full name, mobile number, optional alternative mobile number, and delivery address (city, state, PIN code) strictly to process and deliver your order.',
      },
      {
        heading: 'How We Use Your Information',
        body: `Your details are used to record your order request, coordinate confirmation via WhatsApp (${BRAND.whatsappDisplay}), and arrange delivery from ${BRAND.location}. We never sell or rent customer data.`,
      },
      {
        heading: 'Contact for Privacy Questions',
        body: `For any privacy or data removal request, message ${BRAND.name} directly on WhatsApp at ${BRAND.whatsappDisplay}.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: `Shopping terms for ${BRAND.name}.`,
    sections: [
      {
        heading: 'Product Pricing',
        body: 'All 8 listed daily-essential products on this website are priced at ₹10 per unit. Applicable delivery charges are calculated and displayed separately at checkout.',
      },
      {
        heading: 'Order Confirmation',
        body: `Submitting an order at checkout creates an order request and opens WhatsApp for verification. Orders are only considered confirmed once ${BRAND.name} explicitly confirms availability and delivery with you.`,
      },
      {
        heading: 'Payment Options',
        body: 'We support Cash on Delivery, UPI Payment, and prepared Online Payment options. Payment instructions are finalized upon business confirmation.',
      },
    ],
  },
  return: {
    title: 'Return Policy',
    subtitle: `Return and replacement guidelines for ${BRAND.name}.`,
    sections: [
      {
        heading: 'Damaged or Wrong Item Received',
        body: `If you receive a damaged, leaked, or incorrect item, please share a clear photo on WhatsApp (${BRAND.whatsappDisplay}) within 24 hours of delivery.`,
      },
      {
        heading: 'Hygiene & Personal Care Items',
        body: 'For hygiene reasons, opened or used personal care products (face wash, ear buds, talcum powder, oils, kukkam) cannot be returned unless damaged or incorrect upon arrival.',
      },
    ],
  },
  shipping: {
    title: 'Shipping Policy',
    subtitle: `Delivery timelines and charges from ${BRAND.location}.`,
    sections: [
      {
        heading: 'Separate Delivery Charges',
        body: 'Because every product is priced at an ultra-affordable ₹10, delivery charges are billed separately at checkout and are not included in the ₹10 product price.',
      },
      {
        heading: 'Dispatch & Delivery Areas',
        body: `Orders are dispatched from ${BRAND.location}. Local Ongole deliveries and regional Andhra Pradesh / India courier timelines are shared when your order is confirmed on WhatsApp.`,
      },
    ],
  },
};

export default function PolicyPage({ type }) {
  const policy = POLICIES[type] || POLICIES.privacy;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>{policy.title}</h1>
          <p>{policy.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="card" style={{ display: 'grid', gap: 22 }}>
            {policy.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 style={{ fontSize: '1.25rem', color: '#c2410c', marginBottom: 8 }}>
                  {sec.heading}
                </h2>
                <p style={{ margin: 0, color: '#374151' }}>{sec.body}</p>
              </div>
            ))}

            <div style={{ paddingTop: 12, borderTop: '1px solid #f3e8dd', display: 'flex', gap: 12 }}>
              <Link to="/shop" className="btn btn-primary">
                Back to Shop
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
