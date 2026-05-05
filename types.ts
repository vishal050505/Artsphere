
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user'
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
  password?: string;
}

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year?: number;
  description: string;
  category: string;
  price: number;
  imageUrl: string;
  availability: 'available' | 'sold';
  createdAt: string;
}

export interface CartItem extends Artwork {
  quantity: number;
}

export type PaymentMethod = 'credit_card' | 'debit_card' | 'upi';

export interface PaymentDetails {
  method: PaymentMethod;
  status: 'pending' | 'completed' | 'failed';
  amount: number;
  currency: 'INR';
  transactionId: string;
  paidAt: string;
  cardLast4?: string;
  upiId?: string;
}

export interface Order {
  id: string;
  userId: string;
  username: string;
  items: CartItem[];
  totalPrice: number;
  status: 'pending' | 'completed' | 'shipped';
  payment?: PaymentDetails;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
