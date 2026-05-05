import { Artwork, CartItem, Order, PaymentMethod, User, UserRole } from '../types';

interface CheckoutPaymentInput {
  method: PaymentMethod;
  cardholderName?: string;
  cardNumber?: string;
  expiry?: string;
  upiId?: string;
}

const request = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  const response = await fetch(`/api${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message || 'ArtSphere API request failed.');
  }

  return payload as T;
};

export const api = {
  login: (username: string, password: string) =>
    request<User>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  register: (username: string, password: string, role: UserRole) =>
    request<User>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, password, role }),
    }),

  getUsers: () => request<User[]>('/users'),

  getArtworks: () => request<Artwork[]>('/artworks'),

  getArtwork: (id: string) => request<Artwork>(`/artworks/${id}`),

  saveArtwork: (artwork: Partial<Artwork>) =>
    request<Artwork>(artwork.id ? `/artworks/${artwork.id}` : '/artworks', {
      method: artwork.id ? 'PUT' : 'POST',
      body: JSON.stringify(artwork),
    }),

  deleteArtwork: (id: string) =>
    request<{ success: boolean }>(`/artworks/${id}`, { method: 'DELETE' }),

  getOrders: () => request<Order[]>('/orders'),

  getOrdersByUser: (userId: string) => request<Order[]>(`/orders/user/${userId}`),

  createOrder: (user: User, items: CartItem[], totalPrice: number, payment: CheckoutPaymentInput) =>
    request<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify({ user, items, totalPrice, payment }),
    }),

  getRazorpayKey: () => request<{ key: string }>('/razorpay/key'),

  createRazorpayOrder: (amount: number) =>
    request<any>('/razorpay/order', {
      method: 'POST',
      body: JSON.stringify({ amount }),
    }),

  verifyRazorpayPayment: (data: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) =>
    request<{ success: boolean; message: string }>('/razorpay/verify', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};
