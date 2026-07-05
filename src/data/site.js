export const WHATSAPP_NUMBER = "918618912229";
export const PHONE_DISPLAY = "+91 86189 12229";
export const INSTAGRAM_HANDLE = "the_giftpress";
export const INSTAGRAM_URL = "https://instagram.com/the_giftpress";

const DEFAULT_MESSAGE_TEMPLATE = ({ product = "", occasion = "", customization = "" } = {}) =>
  `Hello \uD83D\uDC4B\n\nI would like to order from The Gift Press.\n\nProduct: ${product}\nOccasion: ${occasion}\nCustomization: ${customization}\nPreferred Delivery Date: \n\nPlease let me know the pricing and availability.\n\nThank you.`;

/**
 * Build a wa.me link pre-filled with the standard order enquiry message.
 * Pass a product name to prefill the "Product" field (used on product cards).
 */
export function getWhatsAppLink(product) {
  const message = DEFAULT_MESSAGE_TEMPLATE({ product });
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
