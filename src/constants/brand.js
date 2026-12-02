export const BRAND = {
  name: 'JEENI 10 RUPEES BAZAAR',
  shortName: 'JEENI ₹10 BAZAAR',
  founder: 'Old Fort Naga Lakshmi',
  location: 'Ongole, Andhra Pradesh, India',
  whatsappDisplay: '+91 90326 69598',
  whatsappDigits: '919032669598',
  whatsappUrl: 'https://wa.me/919032669598',
  instagramUrl:
    'https://www.instagram.com/reddy__gari__ammaii?hvrq=MWtmbHBpZzg4d3dkcA==',
  tagline: 'SMALL PRICE. SMART SHOPPING.',
  concept: 'EVERYTHING JUST ₹10',
};

export const PAYMENT_OPTIONS = [
  {
    id: 'Cash on Delivery',
    label: 'Cash on Delivery',
    description: 'Pay in cash when your order is delivered after business confirmation.',
    badge: 'Popular',
  },
  {
    id: 'UPI Payment',
    label: 'UPI Payment',
    description:
      'GPay, PhonePe, or Paytm UPI details will be shared on WhatsApp upon order confirmation.',
    badge: 'Ready',
  },
  {
    id: 'Online Payment',
    label: 'Online Payment',
    description:
      'Prepared for online gateway integration. Payment link will be shared via WhatsApp after confirmation.',
    badge: 'Gateway Ready',
  },
];

export const ORDER_STATUSES = [
  'Pending Confirmation',
  'Confirmed',
  'Packed',
  'Shipped',
  'Delivered',
  'Cancelled',
];
