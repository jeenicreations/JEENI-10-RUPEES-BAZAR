import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export default function ShopPage() {
  const { products } = useStore();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ['All', ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [products, query, selectedCategory]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Shop All ₹10 Essentials</h1>
          <p>
            Explore our complete 8-product catalog. Every item is priced at just ₹10 ONLY with
            genuine packaging.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            className="card"
            style={{
              marginBottom: 28,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 420 }}>
              <Search
                size={18}
                color="#9ca3af"
                style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="search"
                className="form-control"
                style={{ paddingLeft: 42 }}
                placeholder="Search Coconut Oil, Parachute, Ponds, Comb..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search products"
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <SlidersHorizontal size={16} color="#ea580c" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={
                    selectedCategory === cat ? 'btn btn-primary' : 'btn btn-secondary'
                  }
                  style={{ padding: '7px 14px', fontSize: '0.82rem', borderRadius: 999 }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              marginBottom: 18,
              fontSize: '0.9rem',
              color: '#6b7280',
              fontWeight: 600,
            }}
          >
            Showing {filteredProducts.length} of {products.length} products &bull; Fixed Price: ₹10
            each
          </div>

          {filteredProducts.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 48 }}>
              <h3 style={{ marginBottom: 8 }}>No matching products found</h3>
              <p style={{ color: '#6b7280', marginBottom: 18 }}>
                Try clearing your search or selecting &ldquo;All&rdquo; categories.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
