import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, PackageCheck, Plus, ShoppingCart, Zap } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart } = useStore();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [imgFailed, setImgFailed] = useState(false);

  const isOutOfStock = product.stock <= 0 || product.active === false;

  const handleDecrement = () => {
    setQuantity((q) => Math.max(1, q - 1));
  };

  const handleIncrement = () => {
    setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1));
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, false);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, false);
    navigate('/checkout');
  };

  return (
    <article className="product-card">
      <div className="product-img-frame">
        <span className="product-category-chip">{product.category}</span>
        <span className={`product-stock-chip ${isOutOfStock ? 'out-stock' : 'in-stock'}`}>
          {isOutOfStock ? 'Out of Stock' : 'In Stock'}
        </span>

        {!imgFailed && product.image ? (
          <img
            src={product.image}
            alt={`${product.name} - ${product.packagingLabel}`}
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div
            style={{
              textAlign: 'center',
              color: '#9ca3af',
              fontSize: '0.82rem',
              padding: '12px',
            }}
          >
            <strong>Image Pending</strong>
            <div>{product.name}</div>
          </div>
        )}
      </div>

      <div className="product-packaging-tag">
        <PackageCheck size={14} />
        <span>{product.packagingLabel || 'Original Product Packaging'}</span>
      </div>

      <h3 className="product-title">{product.name}</h3>
      <p className="product-desc">{product.description}</p>

      <div className="product-price-row">
        <div>
          <div className="product-price-badge">₹{product.price} ONLY</div>
        </div>

        <div className="qty-selector" aria-label={`Quantity for ${product.name}`}>
          <button
            type="button"
            onClick={handleDecrement}
            disabled={isOutOfStock || quantity <= 1}
            aria-label="Decrease quantity"
          >
            <Minus size={14} />
          </button>
          <span>{quantity}</span>
          <button
            type="button"
            onClick={handleIncrement}
            disabled={isOutOfStock || quantity >= product.stock}
            aria-label="Increase quantity"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      <div className="product-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
        >
          <ShoppingCart size={15} />
          <span>Add to Cart</span>
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleBuyNow}
          disabled={isOutOfStock}
        >
          <Zap size={15} />
          <span>Buy Now</span>
        </button>
      </div>
    </article>
  );
}
