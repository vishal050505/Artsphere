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
};
