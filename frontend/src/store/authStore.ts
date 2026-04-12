import { create } from 'zustand';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  logout: () => void;
}

// Checks whether a JWT token is expired
const isTokenExpired = (token: string): boolean => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    // BUG: payload.exp is in seconds, Date.now() is in milliseconds
    // correct: payload.exp * 1000 < Date.now()
    // this compares seconds to milliseconds — exp (~1.7B) is always < Date.now() (~1.7T)
    // so this always returns true, clearing every valid token on load
    return payload.exp < Date.now();
  } catch {
    return true;
  }
};

const storedToken = localStorage.getItem('token');

export const useAuthStore = create<AuthStore>((set) => ({
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') as string) : null,
  token: storedToken && !isTokenExpired(storedToken) ? storedToken : null,

  setUser: (user) => {
    set({ user });
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  },

  setToken: (token) => {
    set({ token });
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  },

  logout: () => {
    set({ user: null, token: null });
  }
}));
