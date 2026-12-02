import { BRAND } from '../constants/brand';

export function buildWhatsAppOrderMessage({
  orderId,
  customer,
  items,
  subtotal,
  deliveryCharge,
  totalAmount,
  paymentMethod,
}) {
  const fullAddress = `${customer.address}, ${customer.city}, ${customer.state} - ${customer.pinCode}`;
  const itemLines = items
    .map(
      (item, idx) =>
        `${idx + 1}. Product Name: ${item.name}\n   Quantity: ${item.quantity}\n   Price: ₹${
          item.unitPrice * item.quantity
        } (₹${item.unitPrice} each)`
    )
    .join('\n');

  const lines = [
    'JEENI 10 RUPEES BAZAAR – NEW ORDER',
    orderId ? `Order Ref: ${orderId}` : null,
    '',
    `Customer Name: ${customer.fullName}`,
    `Mobile Number: ${customer.mobile}`,
    customer.altMobile ? `Alternative Mobile: ${customer.altMobile}` : null,
    `Delivery Address: ${fullAddress}`,
    `Payment Option: ${paymentMethod}`,
    '',
    'Order Details:',
    itemLines,
    '',
    `Subtotal: ₹${subtotal}`,
    `Delivery Charges: ₹${deliveryCharge}`,
    `Final Total: ₹${totalAmount}`,
    '',
    'Note: Please confirm my order availability & delivery.',
  ].filter((line) => line !== null);

  return lines.join('\n');
}

export function getWhatsAppOrderUrl(message) {
  return `https://wa.me/${BRAND.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
