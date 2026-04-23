
import { User, Artwork, Order, UserRole } from '../types';
import { INITIAL_ARTWORKS } from '../constants';

const KEYS = {
  USERS: 'artsphere_users',
  ARTWORKS: 'artsphere_artworks',
  ORDERS: 'artsphere_orders',
  CURRENT_USER: 'artsphere_session'
};

export const storage = {
  getUsers: (): User[] => {
    try {
      return JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
    } catch (e) {
      return [];
    }
  },
  saveUsers: (users: User[]) => localStorage.setItem(KEYS.USERS, JSON.stringify(users)),

  getArtworks: (): Artwork[] => {
    try {
      const data = localStorage.getItem(KEYS.ARTWORKS);
      if (!data) {
        localStorage.setItem(KEYS.ARTWORKS, JSON.stringify(INITIAL_ARTWORKS));
        return INITIAL_ARTWORKS;
      }
      return JSON.parse(data);
    } catch (e) {
      return INITIAL_ARTWORKS;
    }
  },
  saveArtworks: (artworks: Artwork[]) => localStorage.setItem(KEYS.ARTWORKS, JSON.stringify(artworks)),

  getOrders: (): Order[] => {
    try {
      return JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]');
    } catch (e) {
      return [];
    }
  },
  saveOrders: (orders: Order[]) => localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders)),

  getSession: (): User | null => {
    try {
      return JSON.parse(localStorage.getItem(KEYS.CURRENT_USER) || 'null');
    } catch (e) {
      return null;
    }
  },
  setSession: (user: User | null) => localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user)),

  initAdmin: () => {
    const users = storage.getUsers();
    if (!users.find(u => u.role === UserRole.ADMIN)) {
      const admin: User = {
        id: 'admin-1',
        username: 'admin',
        role: UserRole.ADMIN,
        password: 'admin'
      };
      storage.saveUsers([...users, admin]);
    }
  }
};
