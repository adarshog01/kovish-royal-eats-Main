declare global {
  interface Window {
    Razorpay: any;
  }
}

const RAZORPAY_KEY = 'rzp_test_SLwOCZEcOZJQGX';

export const loadRazorpay = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

interface PaymentOptions {
  amount: number;
  orderId: string;
  customerName: string;
  phone: string;
  onSuccess: (paymentId: string) => void;
  onFailure: () => void;
}

export const openRazorpayCheckout = async (options: PaymentOptions) => {
  const loaded = await loadRazorpay();
  if (!loaded) {
    alert('Failed to load payment gateway. Please try again.');
    return;
  }

  const rzpOptions = {
    key: RAZORPAY_KEY,
    amount: options.amount * 100, // paise
    currency: 'INR',
    name: 'Kovish',
    description: `Order ${options.orderId}`,
    handler: (response: any) => {
      options.onSuccess(response.razorpay_payment_id);
    },
    prefill: {
      name: options.customerName,
      contact: options.phone,
    },
    theme: {
      color: '#C5A040',
    },
    modal: {
      ondismiss: options.onFailure,
    },
  };

  const rzp = new window.Razorpay(rzpOptions);
  rzp.open();
};
