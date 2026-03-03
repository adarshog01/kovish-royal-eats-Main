export const generateOrderId = (): string => {
  const year = new Date().getFullYear();
  const num = Math.floor(1000 + Math.random() * 9000);
  return `KOV-${year}-${num}`;
};

export const COUPON_CODE = 'SECTOR14';
export const COUPON_DISCOUNT = 0.10; // 10%

export const applyCoupon = (code: string, subtotal: number): { valid: boolean; discount: number } => {
  if (code.toUpperCase() === COUPON_CODE) {
    return { valid: true, discount: Math.round(subtotal * COUPON_DISCOUNT) };
  }
  return { valid: false, discount: 0 };
};

export const PHONE_NUMBER = '8353964663';
export const WHATSAPP_URL = 'https://wa.me/918353964663?text=Hi!%20I%20would%20like%20to%20place%20an%20order%20from%20Kovish.';
