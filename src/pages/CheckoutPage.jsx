import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCopy,
  CreditCard,
  ExternalLink,
  MessageCircle,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { BRAND, PAYMENT_OPTIONS } from '../constants/brand';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppOrderMessage, getWhatsAppOrderUrl } from '../utils/whatsapp';

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  altMobile: '',
  address: '',
  city: '',
  state: 'Andhra Pradesh',
  pinCode: '',
  paymentMethod: 'Cash on Delivery',
};

export default function CheckoutPage() {
  const {
    cartItems,
    totalQuantity,
    subtotal,
    deliveryCharge,
    finalTotal,
    settings,
    clearCart,
    refreshStoreData,
    showToast,
  } = useStore();

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanMob = form.mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanMob)) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    const cleanAlt = form.altMobile.replace(/\D/g, '');
    if (cleanAlt && !/^[6-9]\d{9}$/.test(cleanAlt)) {
      next.altMobile = 'Alternative mobile must be a valid 10-digit number.';
    }
    if (!form.address.trim() || form.address.trim().length < 6) {
      next.address = 'Please enter complete house/street/landmark address.';
    }
    if (!form.city.trim() || form.city.trim().length < 2) {
      next.city = 'Please enter your city or town.';
    }
    if (!form.state.trim() || form.state.trim().length < 2) {
      next.state = 'Please enter your state.';
    }
    const cleanPin = form.pinCode.replace(/\D/g, '');
    if (!/^\d{6}$/.test(cleanPin)) {
      next.pinCode = 'Enter a valid 6-digit PIN code.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (cartItems.length === 0) {
      setSubmitError('Your cart is empty. Please add products before placing an order.');
      return;
    }
    if (!validate()) return;

    setSubmitting(true);
    try {
      const payload = {
        fullName: form.fullName.trim(),
        mobile: form.mobile.replace(/\D/g, ''),
        altMobile: form.altMobile.replace(/\D/g, ''),
        address: form.address.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        pinCode: form.pinCode.replace(/\D/g, ''),
        paymentMethod: form.paymentMethod,
        items: cartItems.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit order.');
      }

      const order = data.order;
      const waMessage = buildWhatsAppOrderMessage({
        orderId: order.id,
        customer: order.customer,
        items: order.items,
        subtotal: order.subtotal,
        deliveryCharge: order.deliveryCharge,
        totalAmount: order.totalAmount,
        paymentMethod: order.paymentMethod,
      });
      const waUrl = getWhatsAppOrderUrl(waMessage);

      setSubmittedOrder({ order, waMessage, waUrl });
      clearCart();
      refreshStoreData();

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setSubmitError(err.message || 'Order submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    if (!submittedOrder) return;
    try {
      await navigator.clipboard.writeText(submittedOrder.waMessage);
      showToast('Order summary copied to clipboard');
    } catch {
      showToast('Could not copy automatically. Please use Open WhatsApp button.', 'error');
    }
  };

  if (submittedOrder) {
    const { order, waMessage, waUrl } = submittedOrder;
    return (
      <>
        <section className="page-hero">
          <div className="container">
            <h1>Order Request Submitted</h1>
            <p>
              Reference ID: <strong>{order.id}</strong> &bull; Status:{' '}
              <strong>{order.status}</strong>
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container" style={{ maxWidth: 780 }}>
            <div className="card">
              <div className="alert-warning" style={{ marginBottom: 20 }}>
                <strong>Pending Business Confirmation:</strong> Your order request has been
                recorded and prepared for WhatsApp. Your order is{' '}
                <strong>not confirmed</strong> until {BRAND.name} confirms availability and
                delivery with you on WhatsApp ({BRAND.whatsappDisplay}).
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={18} />
                  <span>Send Order on WhatsApp</span>
                  <ExternalLink size={15} />
                </a>

                <button type="button" className="btn btn-secondary" onClick={handleCopyMessage}>
                  <ClipboardCopy size={17} />
                  <span>Copy Order Message</span>
                </button>

                <Link to="/shop" className="btn btn-dark">
                  <span>Back to Shop</span>
                </Link>
              </div>

              <div
                style={{
                  background: '#fffaf5',
                  border: '1px solid #fed7aa',
                  borderRadius: 14,
                  padding: 18,
                  marginBottom: 18,
                }}
              >
                <h4 style={{ marginBottom: 10 }}>Prepared WhatsApp Order Message</h4>
                <pre
                  style={{
                    margin: 0,
                    whiteSpace: 'pre-wrap',
                    fontFamily: 'inherit',
                    fontSize: '0.88rem',
                    color: '#374151',
                  }}
                >
                  {waMessage}
                </pre>
              </div>

              <div style={{ fontSize: '0.9rem', color: '#4b5563' }}>
                <div>
                  <strong>Payment Option Selected:</strong> {order.paymentMethod}
                </div>
                <div>
                  <strong>Subtotal:</strong> ₹{order.subtotal} &bull;{' '}
                  <strong>Delivery Charges:</strong> ₹{order.deliveryCharge} &bull;{' '}
                  <strong>Final Total:</strong> ₹{order.totalAmount}
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Checkout</h1>
          <p>
            Enter your delivery details and submit your order directly to {BRAND.name} via
            WhatsApp.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {cartItems.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 48 }}>
              <ShoppingBag size={48} color="#fb923c" style={{ margin: '0 auto 12px' }} />
              <h2 style={{ marginBottom: 8 }}>No Items in Your Cart</h2>
              <p style={{ color: '#6b7280', marginBottom: 20 }}>
                Add products from our ₹10 catalog to proceed with checkout.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Browse Products
              </Link>
            </div>
          ) : (
            <form onSubmit={handlePlaceOrder} className="checkout-layout" noValidate>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <div className="card">
                  <h3 style={{ marginBottom: 18 }}>1. Customer &amp; Delivery Details</h3>

                  {submitError && (
                    <div className="alert-error" style={{ marginBottom: 16 }}>
                      <AlertCircle
                        size={16}
                        style={{ verticalAlign: 'text-bottom', marginRight: 6 }}
                      />
                      {submitError}
                    </div>
                  )}

                  <div className="form-grid">
                    <div className="form-group full">
                      <label htmlFor="fullName">Customer Full Name *</label>
                      <input
                        id="fullName"
                        type="text"
                        className="form-control"
                        placeholder="Enter full name"
                        value={form.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                      />
                      {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="mobile">Mobile Number *</label>
                      <input
                        id="mobile"
                        type="tel"
                        className="form-control"
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        value={form.mobile}
                        onChange={(e) => handleChange('mobile', e.target.value)}
                      />
                      {errors.mobile && <span className="field-error">{errors.mobile}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="altMobile">Alternative Mobile Number (Optional)</label>
                      <input
                        id="altMobile"
                        type="tel"
                        className="form-control"
                        placeholder="Optional 10-digit number"
                        maxLength={10}
                        value={form.altMobile}
                        onChange={(e) => handleChange('altMobile', e.target.value)}
                      />
                      {errors.altMobile && (
                        <span className="field-error">{errors.altMobile}</span>
                      )}
                    </div>

                    <div className="form-group full">
                      <label htmlFor="address">Full Delivery Address *</label>
                      <textarea
                        id="address"
                        rows={3}
                        className="form-control"
                        placeholder="House No, Street Name, Area, Landmark"
                        value={form.address}
                        onChange={(e) => handleChange('address', e.target.value)}
                      />
                      {errors.address && <span className="field-error">{errors.address}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="city">City *</label>
                      <input
                        id="city"
                        type="text"
                        className="form-control"
                        placeholder="e.g., Ongole"
                        value={form.city}
                        onChange={(e) => handleChange('city', e.target.value)}
                      />
                      {errors.city && <span className="field-error">{errors.city}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="state">State *</label>
                      <input
                        id="state"
                        type="text"
                        className="form-control"
                        placeholder="e.g., Andhra Pradesh"
                        value={form.state}
                        onChange={(e) => handleChange('state', e.target.value)}
                      />
                      {errors.state && <span className="field-error">{errors.state}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="pinCode">PIN Code *</label>
                      <input
                        id="pinCode"
                        type="text"
                        className="form-control"
                        placeholder="6-digit PIN Code"
                        maxLength={6}
                        value={form.pinCode}
                        onChange={(e) => handleChange('pinCode', e.target.value)}
                      />
                      {errors.pinCode && <span className="field-error">{errors.pinCode}</span>}
                    </div>
                  </div>
                </div>

                <div className="card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                    <CreditCard size={20} color="#ea580c" />
                    <h3>2. Payment Options</h3>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {PAYMENT_OPTIONS.map((opt) => {
                      const selected = form.paymentMethod === opt.id;
                      return (
                        <label
                          key={opt.id}
                          className={`payment-option${selected ? ' selected' : ''}`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={opt.id}
                            checked={selected}
                            onChange={(e) => handleChange('paymentMethod', e.target.value)}
                            style={{ marginTop: 4 }}
                          />
                          <div style={{ flex: 1 }}>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: 8,
                              }}
                            >
                              <strong>{opt.label}</strong>
                              <span
                                style={{
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  padding: '2px 9px',
                                  borderRadius: 999,
                                  background: selected ? '#ff6b00' : '#f3f4f6',
                                  color: selected ? '#fff' : '#4b5563',
                                }}
                              >
                                {opt.badge}
                              </span>
                            </div>
                            <div style={{ fontSize: '0.84rem', color: '#6b7280', marginTop: 4 }}>
                              {opt.description}
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              <aside className="card" style={{ position: 'sticky', top: 96 }}>
                <h3 style={{ marginBottom: 14 }}>Order Summary</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                        fontSize: '0.9rem',
                        paddingBottom: 8,
                        borderBottom: '1px solid #f3e8dd',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 600 }}>{item.name}</div>
                        <div style={{ fontSize: '0.78rem', color: '#6b7280' }}>
                          Qty: {item.quantity} × ₹{item.unitPrice}
                        </div>
                      </div>
                      <strong>₹{item.lineTotal}</strong>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: '0.94rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Total Quantity</span>
                    <strong>{totalQuantity} pcs</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Subtotal</span>
                    <strong>₹{subtotal}</strong>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      color: '#374151',
                      background: '#fff7ed',
                      padding: '8px 10px',
                      borderRadius: 10,
                      border: '1px solid #fed7aa',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Truck size={15} color="#ea580c" />
                      Delivery Charges
                    </span>
                    <strong>₹{deliveryCharge}</strong>
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#6b7280' }}>
                    {settings.deliveryNote}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '1.22rem',
                      fontWeight: 800,
                      color: '#c2410c',
                      paddingTop: 12,
                      borderTop: '2px dashed #fed7aa',
                    }}
                  >
                    <span>Final Total Amount</span>
                    <span>₹{finalTotal}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                  style={{ width: '100%', marginTop: 18, padding: '14px 20px' }}
                >
                  <MessageCircle size={18} />
                  <span>{submitting ? 'Preparing Order...' : 'Place Order'}</span>
                </button>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 8,
                    marginTop: 12,
                    fontSize: '0.78rem',
                    color: '#6b7280',
                  }}
                >
                  <CheckCircle2 size={15} color="#ea580c" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    Clicking Place Order saves your order request, prepares the full order details,
                    and opens WhatsApp ({BRAND.whatsappDisplay}) for business confirmation.
                  </span>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
