import React from 'react';
import { MessageCircle, ShoppingCart } from 'lucide-react';
import { BRAND } from '../constants/brand';
import { useStore } from '../context/StoreContext';

export default function FloatingActions() {
  const { totalQuantity, subtotal, setCartOpen, toast } = useStore();

  return (
    <>
      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Chat on WhatsApp with JEENI 10 RUPEES BAZAAR"
      >
        <MessageCircle size={20} />
        <span>WhatsApp Order</span>
      </a>

      {totalQuantity > 0 && (
        <button
          type="button"
          className="mobile-fixed-cart"
          onClick={() => setCartOpen(true)}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <ShoppingCart size={18} />
            <span>
              {totalQuantity} {totalQuantity === 1 ? 'Item' : 'Items'} &bull; ₹{subtotal}
            </span>
          </span>
          <span>View Cart &rarr;</span>
        </button>
      )}

      {toast && (
        <div
          className={`toast-banner${toast.type === 'error' ? ' error' : ''}`}
          role="status"
          aria-live="polite"
        >
          {toast.message}
        </div>
      )}
    </>
  );
}
