import React, { useCallback, useEffect, useState } from 'react';
import {
  ClipboardList,
  Lock,
  LogOut,
  Package,
  RefreshCw,
  Save,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import { BRAND, ORDER_STATUSES } from '../constants/brand';
import { useStore } from '../context/StoreContext';

const TOKEN_KEY = 'jeeni_admin_session_token';

export default function AdminPage() {
  const { refreshStoreData, showToast } = useStore();
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY) || '');
  const [adminUser, setAdminUser] = useState('');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('orders');
  const [loadingDash, setLoadingDash] = useState(false);
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    confirmedOrders: 0,
    totalSales: 0,
  });
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [deliveryForm, setDeliveryForm] = useState({
    deliveryCharge: 40,
    deliveryNote: '',
  });
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [productEdits, setProductEdits] = useState({});

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken('');
    setAdminUser('');
  }, []);

  const loadDashboard = useCallback(
    async (activeToken) => {
      if (!activeToken) return;
      setLoadingDash(true);
      try {
        const res = await fetch('/api/admin/dashboard', {
          headers: { Authorization: `Bearer ${activeToken}` },
        });
        if (res.status === 401) {
          logout();
          return;
        }
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load dashboard');
        setStats(data.stats || {});
        setOrders(data.orders || []);
        setProducts(data.products || []);
        setDeliveryForm({
          deliveryCharge: data.settings?.deliveryCharge ?? 40,
          deliveryNote: data.settings?.deliveryNote ?? '',
        });
        const initialEdits = {};
        (data.products || []).forEach((p) => {
          initialEdits[p.id] = {
            name: p.name,
            description: p.description,
            packagingLabel: p.packagingLabel,
            image: p.image,
            stock: p.stock,
            active: p.active !== false,
          };
        });
        setProductEdits(initialEdits);
      } catch (err) {
        showToast(err.message || 'Dashboard fetch error', 'error');
      } finally {
        setLoadingDash(false);
      }
    },
    [logout, showToast]
  );

  useEffect(() => {
    if (!token) return;
    fetch('/api/admin/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) {
          logout();
          return;
        }
        const data = await res.json();
        setAdminUser(data.username || 'Admin');
        loadDashboard(token);
      })
      .catch(() => logout());
  }, [token, logout, loadDashboard]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }
      sessionStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setAdminUser(data.username);
      setLoginForm({ username: '', password: '' });
      showToast('Signed in to Admin Dashboard');
    } catch (err) {
      setLoginError(err.message || 'Invalid credentials');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleOrderStatusChange = async (orderId, nextStatus, adminNote = '') => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus, adminNote }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not update order');
      setOrders((prev) => prev.map((o) => (o.id === orderId ? data.order : o)));
      if (data.stats) setStats(data.stats);
      if (selectedOrder?.id === orderId) setSelectedOrder(data.order);
      showToast(`Order ${orderId} marked as ${nextStatus}`);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleProductField = (productId, field, value) => {
    setProductEdits((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [field]: value,
      },
    }));
  };

  const handleSaveProduct = async (productId) => {
    const edits = productEdits[productId];
    if (!edits) return;
    try {
      const res = await fetch(`/api/admin/products/${productId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...edits,
          stock: Number(edits.stock),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not update product');
      setProducts((prev) => prev.map((p) => (p.id === productId ? data.product : p)));
      await refreshStoreData();
      showToast(`Saved changes for ${data.product.name}`);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleSaveDelivery = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          deliveryCharge: Number(deliveryForm.deliveryCharge),
          deliveryNote: deliveryForm.deliveryNote,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not save settings');
      setDeliveryForm({
        deliveryCharge: data.settings.deliveryCharge,
        deliveryNote: data.settings.deliveryNote,
      });
      await refreshStoreData();
      showToast('Delivery charges updated successfully');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  if (!token) {
    return (
      <>
        <section className="page-hero">
          <div className="container">
            <h1>Admin Dashboard Login</h1>
            <p>Authorized store administrator access only &bull; {BRAND.name}</p>
          </div>
        </section>

        <section className="section">
          <div className="container" style={{ maxWidth: 460 }}>
            <form onSubmit={handleLogin} className="card" style={{ display: 'grid', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="trust-icon" style={{ marginBottom: 0 }}>
                  <Lock size={20} />
                </div>
                <div>
                  <h2 style={{ fontSize: '1.25rem' }}>Secure Admin Sign-In</h2>
                  <span style={{ fontSize: '0.82rem', color: '#6b7280' }}>
                    Server-verified authentication
                  </span>
                </div>
              </div>

              {loginError && <div className="alert-error">{loginError}</div>}

              <div className="form-group">
                <label htmlFor="admin-username">Admin Username</label>
                <input
                  id="admin-username"
                  type="text"
                  className="form-control"
                  autoComplete="username"
                  required
                  value={loginForm.username}
                  onChange={(e) =>
                    setLoginForm((prev) => ({ ...prev, username: e.target.value }))
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="admin-password">Admin Password</label>
                <input
                  id="admin-password"
                  type="password"
                  className="form-control"
                  autoComplete="current-password"
                  required
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm((prev) => ({ ...prev, password: e.target.value }))
                  }
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={loggingIn}>
                <ShieldCheck size={18} />
                <span>{loggingIn ? 'Verifying...' : 'Sign In to Dashboard'}</span>
              </button>
            </form>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="page-hero" style={{ padding: '32px 0' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          <div>
            <h1>Store Admin Dashboard</h1>
            <p>
              Signed in as <strong>{adminUser}</strong> &bull; {BRAND.name}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              className="btn hero-btn-white"
              onClick={() => loadDashboard(token)}
              disabled={loadingDash}
            >
              <RefreshCw size={16} />
              <span>Refresh</span>
            </button>
            <button type="button" className="btn btn-outline-white" onClick={logout}>
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <span>Total Orders</span>
              <strong>{stats.totalOrders}</strong>
            </div>
            <div className="stat-card">
              <span>Total Sales (Excl. Cancelled)</span>
              <strong>₹{stats.totalSales}</strong>
            </div>
            <div className="stat-card">
              <span>Pending Confirmation</span>
              <strong>{stats.pendingOrders}</strong>
            </div>
            <div className="stat-card">
              <span>Confirmed / Active Orders</span>
              <strong>{stats.confirmedOrders}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 22 }}>
            <button
              type="button"
              className={activeTab === 'orders' ? 'btn btn-primary' : 'btn btn-secondary'}
              onClick={() => setActiveTab('orders')}
            >
              <ClipboardList size={17} />
              <span>Orders ({orders.length})</span>
            </button>
            <button
              type="button"
              className={activeTab === 'inventory' ? 'btn btn-primary' : 'btn btn-secondary'}
              onClick={() => setActiveTab('inventory')}
            >
              <Package size={17} />
              <span>Inventory &amp; Products ({products.length})</span>
            </button>
            <button
              type="button"
              className={activeTab === 'delivery' ? 'btn btn-primary' : 'btn btn-secondary'}
              onClick={() => setActiveTab('delivery')}
            >
              <Settings size={17} />
              <span>Delivery Charges</span>
            </button>
          </div>

          {activeTab === 'orders' && (
            <div className="card">
              <h3 style={{ marginBottom: 16 }}>Customer Orders</h3>

              {orders.length === 0 ? (
                <p style={{ color: '#6b7280', margin: 0 }}>
                  No customer orders placed yet. Orders submitted at checkout will appear here.
                </p>
              ) : (
                <div className="table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer Details</th>
                        <th>Items</th>
                        <th>Totals</th>
                        <th>Payment</th>
                        <th>Status</th>
                        <th>Update Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => {
                        const statusKey = order.status.split(' ')[0];
                        return (
                          <tr key={order.id}>
                            <td>
                              <strong>{order.id}</strong>
                              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                                {new Date(order.createdAt).toLocaleString('en-IN')}
                              </div>
                            </td>
                            <td>
                              <strong>{order.customer.fullName}</strong>
                              <div style={{ fontSize: '0.82rem' }}>
                                Mobile: {order.customer.mobile}
                                {order.customer.altMobile
                                  ? ` / Alt: ${order.customer.altMobile}`
                                  : ''}
                              </div>
                              <div style={{ fontSize: '0.78rem', color: '#6b7280', maxWidth: 240 }}>
                                {order.customer.address}, {order.customer.city},{' '}
                                {order.customer.state} - {order.customer.pinCode}
                              </div>
                            </td>
                            <td>
                              {order.items.map((item) => (
                                <div key={item.productId} style={{ fontSize: '0.84rem' }}>
                                  {item.name} × {item.quantity} (₹{item.lineTotal})
                                </div>
                              ))}
                            </td>
                            <td>
                              <div>Sub: ₹{order.subtotal}</div>
                              <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                                Del: ₹{order.deliveryCharge}
                              </div>
                              <strong style={{ color: '#c2410c' }}>
                                Total: ₹{order.totalAmount}
                              </strong>
                            </td>
                            <td>{order.paymentMethod}</td>
                            <td>
                              <span className={`status-pill status-${statusKey}`}>
                                {order.status}
                              </span>
                            </td>
                            <td>
                              <select
                                className="form-control"
                                style={{ padding: '6px 10px', fontSize: '0.84rem', minWidth: 170 }}
                                value={order.status}
                                onChange={(e) =>
                                  handleOrderStatusChange(
                                    order.id,
                                    e.target.value,
                                    order.adminNote || ''
                                  )
                                }
                              >
                                {ORDER_STATUSES.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'inventory' && (
            <div style={{ display: 'grid', gap: 18 }}>
              {products.map((product) => {
                const edit = productEdits[product.id] || product;
                return (
                  <div
                    key={product.id}
                    className="card"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '120px 1fr',
                      gap: 20,
                      alignItems: 'start',
                    }}
                  >
                    <div
                      style={{
                        width: 120,
                        height: 120,
                        borderRadius: 14,
                        border: '1px solid #e5e7eb',
                        background: '#fff',
                        padding: 10,
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <img
                        src={edit.image}
                        alt={edit.name}
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label>Product Name (Fixed Price: ₹10)</label>
                        <input
                          type="text"
                          className="form-control"
                          value={edit.name}
                          onChange={(e) =>
                            handleProductField(product.id, 'name', e.target.value)
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label>Packaging Label</label>
                        <input
                          type="text"
                          className="form-control"
                          value={edit.packagingLabel}
                          onChange={(e) =>
                            handleProductField(product.id, 'packagingLabel', e.target.value)
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label>Product Image URL / Path</label>
                        <input
                          type="text"
                          className="form-control"
                          value={edit.image}
                          onChange={(e) =>
                            handleProductField(product.id, 'image', e.target.value)
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label>Inventory Stock Quantity</label>
                        <input
                          type="number"
                          min={0}
                          className="form-control"
                          value={edit.stock}
                          onChange={(e) =>
                            handleProductField(product.id, 'stock', e.target.value)
                          }
                        />
                      </div>

                      <div className="form-group full">
                        <label>Product Description</label>
                        <input
                          type="text"
                          className="form-control"
                          value={edit.description}
                          onChange={(e) =>
                            handleProductField(product.id, 'description', e.target.value)
                          }
                        />
                      </div>

                      <div
                        className="form-group full"
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                        }}
                      >
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                          <input
                            type="checkbox"
                            checked={Boolean(edit.active)}
                            onChange={(e) =>
                              handleProductField(product.id, 'active', e.target.checked)
                            }
                          />
                          <span>Active &amp; Available for Purchase</span>
                        </label>

                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => handleSaveProduct(product.id)}
                        >
                          <Save size={16} />
                          <span>Save Product</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'delivery' && (
            <form
              onSubmit={handleSaveDelivery}
              className="card"
              style={{ maxWidth: 560, display: 'grid', gap: 16 }}
            >
              <h3>Manage Delivery Charges</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#6b7280' }}>
                Delivery charges are displayed separately from product prices at cart and checkout.
              </p>

              <div className="form-group">
                <label htmlFor="deliveryCharge">Delivery Charge (₹)</label>
                <input
                  id="deliveryCharge"
                  type="number"
                  min={0}
                  className="form-control"
                  value={deliveryForm.deliveryCharge}
                  onChange={(e) =>
                    setDeliveryForm((prev) => ({ ...prev, deliveryCharge: e.target.value }))
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="deliveryNote">Delivery Label / Description</label>
                <input
                  id="deliveryNote"
                  type="text"
                  className="form-control"
                  value={deliveryForm.deliveryNote}
                  onChange={(e) =>
                    setDeliveryForm((prev) => ({ ...prev, deliveryNote: e.target.value }))
                  }
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }}>
                <Save size={17} />
                <span>Update Delivery Settings</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
