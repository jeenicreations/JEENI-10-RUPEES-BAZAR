import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import {
  computeStats,
  createOrder,
  getAdminStats,
  getOrders,
  getProducts,
  getSettings,
  updateOrderStatus,
  updateProduct,
  updateSettings,
} from './db.js';
import { issueAdminToken, requireAdmin, verifyAdminCredentials } from './auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

if (!process.env.VERCEL && fs.existsSync(PUBLIC_DIR)) {
  app.use(express.static(PUBLIC_DIR));
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'JEENI 10 RUPEES BAZAAR API',
    storage: process.env.BLOB_READ_WRITE_TOKEN ? 'vercel-blob' : 'local-json',
  });
});

app.get('/api/products', async (_req, res) => {
  try {
    const products = await getProducts();
    res.json({ products });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/settings', async (_req, res) => {
  try {
    const settings = await getSettings();
    res.json({ settings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  const { fullName, mobile, altMobile, address, city, state, pinCode, paymentMethod, items } =
    req.body || {};

  if (!fullName || String(fullName).trim().length < 2) {
    return res.status(400).json({ error: 'Please enter customer full name.' });
  }
  const cleanMobile = String(mobile || '').replace(/\D/g, '');
  if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
    return res.status(400).json({ error: 'Please enter a valid 10-digit Indian mobile number.' });
  }
  const cleanAlt = String(altMobile || '').replace(/\D/g, '');
  if (cleanAlt && !/^[6-9]\d{9}$/.test(cleanAlt)) {
    return res
      .status(400)
      .json({ error: 'Alternative mobile number must be a valid 10-digit Indian number.' });
  }
  if (!address || String(address).trim().length < 6) {
    return res.status(400).json({ error: 'Please enter your complete delivery address.' });
  }
  if (!city || String(city).trim().length < 2) {
    return res.status(400).json({ error: 'Please enter your city or town.' });
  }
  if (!state || String(state).trim().length < 2) {
    return res.status(400).json({ error: 'Please enter your state.' });
  }
  const cleanPin = String(pinCode || '').replace(/\D/g, '');
  if (!/^\d{6}$/.test(cleanPin)) {
    return res.status(400).json({ error: 'Please enter a valid 6-digit PIN code.' });
  }

  const allowedPayments = ['Cash on Delivery', 'UPI Payment', 'Online Payment'];
  if (!allowedPayments.includes(paymentMethod)) {
    return res.status(400).json({ error: 'Please select a valid payment method.' });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Your cart is empty.' });
  }

  try {
    const order = await createOrder({
      fullName: String(fullName).trim(),
      mobile: cleanMobile,
      altMobile: cleanAlt,
      address: String(address).trim(),
      city: String(city).trim(),
      state: String(state).trim(),
      pinCode: cleanPin,
      paymentMethod,
      items,
    });
    return res.status(201).json({ order });
  } catch (err) {
    return res.status(400).json({ error: err.message || 'Could not create order.' });
  }
});

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }
  try {
    if (!verifyAdminCredentials(String(username).trim(), String(password))) {
      return res.status(401).json({ error: 'Invalid administrator credentials.' });
    }
    const token = issueAdminToken(String(username).trim());
    return res.json({ token, username: String(username).trim() });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/me', requireAdmin, (req, res) => {
  res.json({ username: req.admin.sub, role: req.admin.role });
});

app.get('/api/admin/dashboard', requireAdmin, async (_req, res) => {
  try {
    const [orders, products, settings] = await Promise.all([
      getOrders(),
      getProducts(),
      getSettings(),
    ]);
    res.json({
      stats: computeStats(orders),
      orders,
      products,
      settings,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/admin/orders/:id', requireAdmin, async (req, res) => {
  const { status, adminNote } = req.body || {};
  try {
    const updated = await updateOrderStatus(req.params.id, status, adminNote);
    if (!updated) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    const stats = await getAdminStats();
    return res.json({ order: updated, stats });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

app.patch('/api/admin/products/:id', requireAdmin, async (req, res) => {
  try {
    const updated = await updateProduct(req.params.id, req.body || {});
    if (!updated) {
      return res.status(404).json({ error: 'Product not found.' });
    }
    return res.json({ product: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/settings', requireAdmin, async (req, res) => {
  try {
    const updated = await updateSettings(req.body || {});
    return res.json({ settings: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

if (!process.env.VERCEL && fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    return res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`JEENI 10 RUPEES BAZAAR API running on http://localhost:${PORT}`);
  });
}

export default app;
