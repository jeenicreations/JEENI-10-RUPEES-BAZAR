import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CartPage() {
  const {
    cartItems,
    totalQuantity,
    subtotal,
    deliveryCharge,
    finalTotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Shopping Cart</h1>
          <p>Review your selected ₹10 essentials before proceeding to checkout.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {cartItems.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '56px 24px' }}>
              <ShoppingBag size={52} color="#fb923c" style={{ margin: '0 auto 14px' }} />
              <h2 style={{ marginBottom: 8 }}>Your Shopping Cart is Empty</h2>
              <p style={{ color: '#6b7280', marginBottom: 22 }}>
                Every selected product in our store is just ₹10. Start adding essentials to your
                basket!
              </p>
              <Link to="/shop" className="btn btn-primary">
                <ArrowLeft size={17} />
                <span>Continue Shopping</span>
              </Link>
            </div>
          ) : (
            <div className="checkout-layout">
              <div className="card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 18,
                  }}
                >
                  <h3>Selected Products ({totalQuantity} pcs)</h3>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                    onClick={clearCart}
                  >
                    Clear Cart
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="cart-item-row"
                      style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: '1 1 240px' }}>
                        <div className="cart-item-thumb" style={{ width: 78, height: 78 }}>
                          <img src={item.image} alt={item.name} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '1rem' }}>{item.name}</div>
                          <div style={{ fontSize: '0.82rem', color: '#6b7280' }}>
                            {item.packagingLabel}
                          </div>
                          <div style={{ color: '#ea580c', fontWeight: 700, marginTop: 4 }}>
                            ₹{item.unitPrice} per unit
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                        <div className="qty-selector">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div style={{ minWidth: 72, textAlign: 'right', fontWeight: 800 }}>
                          ₹{item.lineTotal}
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          style={{
                            border: 'none',
                            background: '#fee2e2',
                            color: '#b91c1c',
                            width: 34,
                            height: 34,
                            borderRadius: 10,
                            display: 'grid',
                            placeItems: 'center',
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 22 }}>
                  <Link to="/shop" className="btn btn-secondary">
                    <ArrowLeft size={16} />
                    <span>Continue Shopping</span>
                  </Link>
                </div>
              </div>

              <aside className="card" style={{ position: 'sticky', top: 96 }}>
                <h3 style={{ marginBottom: 16 }}>Cart Summary</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.95rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Total Items</span>
                    <strong>{totalQuantity}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Products Subtotal (₹10 × {totalQuantity})</span>
                    <strong>₹{subtotal}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#4b5563' }}>
                    <span>Delivery Charges</span>
                    <strong>₹{deliveryCharge}</strong>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '1.2rem',
                      fontWeight: 800,
                      color: '#c2410c',
                      paddingTop: 12,
                      borderTop: '2px dashed #fed7aa',
                      marginTop: 4,
                    }}
                  >
                    <span>Final Total</span>
                    <span>₹{finalTotal}</span>
                  </div>
                </div>

                <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: 12 }}>
                  Delivery charges are calculated separately and confirmed by our team on WhatsApp.
                </p>

                <Link
                  to="/checkout"
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: 12 }}
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={18} />
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
