import api from './api';
import { useAuthStore } from '../store/authStore';

interface LoginResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
}

export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/login', { email, password });
    
    // Store token and user
    useAuthStore.getState().setToken(response.data.token);
    useAuthStore.getState().setUser(response.data.user);
    
    return response.data;
  },

  logout: () => {
    useAuthStore.getState().logout();
  }
};
