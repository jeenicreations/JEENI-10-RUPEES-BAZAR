import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { get as blobGet, put as blobPut } from '@vercel/blob';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL ? '/tmp/jeeni-data' : path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');
const BLOB_KEY = 'jeeni-store-db.json';

export const DEFAULT_PRODUCTS = [
  {
    id: 'coconut-oil',
    name: 'Coconut Oil',
    price: 10,
    category: 'Hair & Skin Care',
    packagingLabel: 'Original Coconut Oil Pack',
    description:
      'Pure coconut oil mini pack for everyday hair nourishment, massage, and skin care.',
    image: '/images/products/coconut-oil.png',
    stock: 120,
    active: true,
  },
  {
    id: 'parachute-oil',
    name: 'Parachute Oil',
    price: 10,
    category: 'Hair Care',
    packagingLabel: 'Original Parachute Blue Bottle',
    description:
      'Original Parachute 100% Pure Coconut Oil in its recognizable classic blue bottle.',
    image: '/images/products/parachute-oil.png',
    stock: 150,
    active: true,
  },
  {
    id: 'ponds-powder',
    name: 'Ponds Powder',
    price: 10,
    category: 'Personal Care',
    packagingLabel: "Original POND'S Container",
    description:
      "Original POND'S Dreamflower fragrant talcum powder mini pack for fresh all-day comfort.",
    image: '/images/products/ponds-powder.jpg',
    stock: 100,
    active: true,
  },
  {
    id: 'ear-buds',
    name: 'Pure Cotton Ear Buds Swabs – Ear Cleaning Picks',
    price: 10,
    category: 'Daily Hygiene',
    packagingLabel: 'Double-Tipped Cotton Swabs Pack',
    description:
      'Soft, hygienic pure white cotton ear buds with gentle cotton tips on both ends.',
    image: '/images/products/ear-buds.png',
    stock: 200,
    active: true,
  },
  {
    id: 'himalaya-face-wash',
    name: 'Himalaya Face Wash',
    price: 10,
    category: 'Skin Care',
    packagingLabel: 'Original Himalaya Neem Tube',
    description:
      'Original Himalaya Purifying Neem Face Wash in the signature green and white tube.',
    image: '/images/products/himalaya-face-wash.jpg',
    stock: 110,
    active: true,
  },
  {
    id: 'katukka',
    name: 'Katukka',
    price: 10,
    category: 'Traditional & Herbal',
    packagingLabel: 'Authentic Katukka Pack',
    description:
      'Authentic Katukka (Haritaki / Kadukkai) traditional herbal essential packed fresh.',
    image: '/images/products/katukka.jpg',
    stock: 90,
    active: true,
  },
  {
    id: 'kukkam',
    name: 'Kukkam',
    price: 10,
    category: 'Pooja & Daily Essentials',
    packagingLabel: 'Authentic Kukkam Pack',
    description:
      'Traditional auspicious Kukkam (Kumkum) pack for daily pooja and household rituals.',
    image: '/images/products/kukkam.png',
    stock: 180,
    active: true,
  },
  {
    id: 'comb',
    name: 'Comb',
    price: 10,
    category: 'Grooming',
    packagingLabel: 'Complete Hair Comb',
    description:
      'Sturdy, smooth-tooth everyday hair styling comb gentle on scalp and suitable for all hair types.',
    image: '/images/products/comb.jpg',
    stock: 160,
    active: true,
  },
];

export const DEFAULT_SETTINGS = {
  deliveryCharge: 40,
  deliveryNote: 'Standard Packaging & Delivery Charge (Ongole & Across India)',
  storeName: 'JEENI 10 RUPEES BAZAAR',
  tagline: 'SMALL PRICE. SMART SHOPPING.',
  founder: 'Old Fort Naga Lakshmi',
  location: 'Ongole, Andhra Pradesh, India',
  whatsappNumber: '+91 90326 69598',
  whatsappLink: 'https://wa.me/919032669598',
  instagramLink:
    'https://www.instagram.com/reddy__gari__ammaii?hvrq=MWtmbHBpZzg4d3dkcA==',
};

function createSeedData() {
  return {
    products: DEFAULT_PRODUCTS.map((p) => ({ ...p })),
    settings: { ...DEFAULT_SETTINGS },
    orders: [],
  };
}

function hasBlobStorage() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function ensureLocalDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(createSeedData(), null, 2), 'utf8');
  }
}

async function readDb() {
  if (hasBlobStorage()) {
    try {
      const result = await blobGet(BLOB_KEY, {
        access: 'private',
        useCache: false,
      });
      if (result && result.statusCode === 200 && result.stream) {
        const text = await new Response(result.stream).text();
        return JSON.parse(text);
      }
    } catch {
      // Seed if blob does not exist yet
    }
    const seed = createSeedData();
    await writeDb(seed);
    return seed;
  }

  ensureLocalDb();
  const raw = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(raw);
}

async function writeDb(data) {
  if (hasBlobStorage()) {
    await blobPut(BLOB_KEY, JSON.stringify(data, null, 2), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
    });
    return;
  }

  ensureLocalDb();
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, DB_PATH);
}

export async function getProducts() {
  const db = await readDb();
  return db.products;
}

export async function getProductById(id) {
  const db = await readDb();
  return db.products.find((p) => p.id === id) || null;
}

export async function updateProduct(id, updates) {
  const db = await readDb();
  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const current = db.products[idx];
  const allowed = {
    name:
      typeof updates.name === 'string' && updates.name.trim()
        ? updates.name.trim()
        : current.name,
    description:
      typeof updates.description === 'string'
        ? updates.description.trim()
        : current.description,
    packagingLabel:
      typeof updates.packagingLabel === 'string' && updates.packagingLabel.trim()
        ? updates.packagingLabel.trim()
        : current.packagingLabel,
    category:
      typeof updates.category === 'string' && updates.category.trim()
        ? updates.category.trim()
        : current.category,
    image:
      typeof updates.image === 'string' && updates.image.trim()
        ? updates.image.trim()
        : current.image,
    stock:
      Number.isInteger(Number(updates.stock)) && Number(updates.stock) >= 0
        ? Number(updates.stock)
        : current.stock,
    active: typeof updates.active === 'boolean' ? updates.active : current.active,
  };

  db.products[idx] = { ...current, ...allowed, price: 10 };
  await writeDb(db);
  return db.products[idx];
}

export async function getSettings() {
  const db = await readDb();
  return { ...DEFAULT_SETTINGS, ...db.settings };
}

export async function updateSettings(updates) {
  const db = await readDb();
  const current = { ...DEFAULT_SETTINGS, ...db.settings };
  const parsedCharge = Number(updates.deliveryCharge);
  const next = {
    ...current,
    deliveryCharge:
      !Number.isNaN(parsedCharge) && parsedCharge >= 0
        ? Math.round(parsedCharge)
        : current.deliveryCharge,
    deliveryNote:
      typeof updates.deliveryNote === 'string' && updates.deliveryNote.trim()
        ? updates.deliveryNote.trim()
        : current.deliveryNote,
  };
  db.settings = next;
  await writeDb(db);
  return next;
}

export async function getOrders() {
  const db = await readDb();
  return [...db.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function createOrder(orderPayload) {
  const db = await readDb();
  const settings = { ...DEFAULT_SETTINGS, ...db.settings };

  const orderItems = [];
  for (const item of orderPayload.items) {
    const product = db.products.find((p) => p.id === item.productId);
    if (!product) {
      throw new Error(`Product not found: ${item.productId}`);
    }
    const qty = Number(item.quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 100) {
      throw new Error(`Invalid quantity for ${product.name}`);
    }
    if (product.stock < qty) {
      throw new Error(`Insufficient stock for ${product.name} (Available: ${product.stock})`);
    }
    orderItems.push({
      productId: product.id,
      name: product.name,
      unitPrice: product.price,
      quantity: qty,
      lineTotal: product.price * qty,
    });
  }

  for (const item of orderItems) {
    const prod = db.products.find((p) => p.id === item.productId);
    prod.stock -= item.quantity;
  }

  const subtotal = orderItems.reduce((sum, i) => sum + i.lineTotal, 0);
  const deliveryCharge = Number(settings.deliveryCharge);
  const totalAmount = subtotal + deliveryCharge;
  const totalQuantity = orderItems.reduce((sum, i) => sum + i.quantity, 0);

  const orderId = `JNB-${Date.now().toString(36).toUpperCase()}-${Math.floor(
    100 + Math.random() * 900
  )}`;

  const newOrder = {
    id: orderId,
    customer: {
      fullName: orderPayload.fullName,
      mobile: orderPayload.mobile,
      altMobile: orderPayload.altMobile || '',
      address: orderPayload.address,
      city: orderPayload.city,
      state: orderPayload.state,
      pinCode: orderPayload.pinCode,
    },
    paymentMethod: orderPayload.paymentMethod,
    paymentStatus: 'Pending Business Verification',
    status: 'Pending Confirmation',
    items: orderItems,
    totalQuantity,
    subtotal,
    deliveryCharge,
    totalAmount,
    adminNote: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  db.orders.unshift(newOrder);
  await writeDb(db);
  return newOrder;
}

export async function updateOrderStatus(orderId, status, adminNote) {
  const validStatuses = [
    'Pending Confirmation',
    'Confirmed',
    'Packed',
    'Shipped',
    'Delivered',
    'Cancelled',
  ];
  if (!validStatuses.includes(status)) {
    throw new Error('Invalid order status');
  }
  const db = await readDb();
  const idx = db.orders.findIndex((o) => o.id === orderId);
  if (idx === -1) return null;

  db.orders[idx].status = status;
  if (typeof adminNote === 'string') {
    db.orders[idx].adminNote = adminNote.trim();
  }
  db.orders[idx].updatedAt = new Date().toISOString();
  await writeDb(db);
  return db.orders[idx];
}

export function computeStats(orders) {
  const nonCancelled = orders.filter((o) => o.status !== 'Cancelled');
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === 'Pending Confirmation').length;
  const confirmedOrders = orders.filter((o) =>
    ['Confirmed', 'Packed', 'Shipped', 'Delivered'].includes(o.status)
  ).length;
  const totalSales = nonCancelled.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const totalItemsSold = nonCancelled.reduce((sum, o) => sum + Number(o.totalQuantity || 0), 0);

  return {
    totalOrders,
    pendingOrders,
    confirmedOrders,
    totalSales,
    totalItemsSold,
  };
}

export async function getAdminStats() {
  const orders = await getOrders();
  return computeStats(orders);
}
