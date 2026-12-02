import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cartItems,
    totalQuantity,
    subtotal,
    deliveryCharge,
    finalTotal,
    updateCartQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  if (!cartOpen) return null;

  const handleCheckout = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={() => setCartOpen(false)}
    >
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingBag size={20} color="#ea580c" />
            <div>
              <h3 style={{ fontSize: '1.05rem' }}>Your Shopping Cart</h3>
              <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>
                {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} selected
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: '1px solid #e5e7eb',
              background: '#fff',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px' }}>
              <ShoppingBag size={44} color="#fb923c" style={{ margin: '0 auto 12px' }} />
              <h4 style={{ marginBottom: 6 }}>Your cart is empty</h4>
              <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: 20 }}>
                Add daily essentials at just ₹10 each!
              </p>
              <Link
                to="/shop"
                className="btn btn-primary"
                onClick={() => setCartOpen(false)}
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item-row">
                <div className="cart-item-thumb">
                  <img src={item.image} alt={item.name} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      marginBottom: 2,
                      color: '#111827',
                    }}
                  >
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#ea580c', fontWeight: 700 }}>
                    ₹{item.unitPrice} × {item.quantity} = ₹{item.lineTotal}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: 8,
                    }}
                  >
                    <div className="qty-selector">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name}`}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: '#b91c1c',
                        padding: 6,
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span>Total Quantity</span>
                <strong>{totalQuantity} pcs</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span>Products Subtotal</span>
                <strong>₹{subtotal}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#6b7280' }}>
                <span>Delivery Charges</span>
                <span>₹{deliveryCharge}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.08rem',
                  fontWeight: 800,
                  paddingTop: 8,
                  borderTop: '1px dashed #fed7aa',
                  color: '#c2410c',
                }}
              >
                <span>Estimated Total</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 8 }}>
              <button type="button" className="btn btn-primary" onClick={handleCheckout}>
                <span>Proceed to Checkout</span>
                <ArrowRight size={17} />
              </button>
              <Link
                to="/cart"
                className="btn btn-secondary"
                onClick={() => setCartOpen(false)}
              >
                View Full Cart & Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
