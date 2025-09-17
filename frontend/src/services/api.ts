import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  ApiResponse, 
  AuthResponse, 
  User, 
  BankAccount, 
  Subscription, 
  Notification, 
  UserSettings, 
  DashboardStats,
  LoginForm,
  RegisterForm,
  UpdateProfileForm,
  UpdateSettingsForm,
  PlaidLinkTokenResponse,
  PlaidExchangeTokenRequest
} from '../types';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3001/api',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor to handle auth errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(credentials: LoginForm): Promise<ApiResponse<AuthResponse>> {
    const response: AxiosResponse<ApiResponse<AuthResponse>> = await this.api.post('/auth/login', credentials);
    return response.data;
  }

  async register(userData: RegisterForm): Promise<ApiResponse<AuthResponse>> {
    const response: AxiosResponse<ApiResponse<AuthResponse>> = await this.api.post('/auth/register', userData);
    return response.data;
  }

  async googleAuth(googleData: any): Promise<ApiResponse<AuthResponse>> {
    const response: AxiosResponse<ApiResponse<AuthResponse>> = await this.api.post('/auth/google', googleData);
    return response.data;
  }

  async refreshToken(token: string): Promise<ApiResponse<AuthResponse>> {
    const response: AxiosResponse<ApiResponse<AuthResponse>> = await this.api.post('/auth/refresh', { token });
    return response.data;
  }

  async logout(): Promise<ApiResponse<any>> {
    const response: AxiosResponse<ApiResponse<any>> = await this.api.post('/auth/logout');
    return response.data;
  }

  // User endpoints
  async getProfile(): Promise<ApiResponse<User>> {
    const response: AxiosResponse<ApiResponse<User>> = await this.api.get('/user/profile');
    return response.data;
  }

  async updateProfile(data: UpdateProfileForm): Promise<ApiResponse<User>> {
    const response: AxiosResponse<ApiResponse<User>> = await this.api.put('/user/profile', data);
    return response.data;
  }

  async getSettings(): Promise<ApiResponse<UserSettings>> {
    const response: AxiosResponse<ApiResponse<UserSettings>> = await this.api.get('/user/settings');
    return response.data;
  }

  async updateSettings(data: UpdateSettingsForm): Promise<ApiResponse<UserSettings>> {
    const response: AxiosResponse<ApiResponse<UserSettings>> = await this.api.put('/user/settings', data);
    return response.data;
  }

  async deleteAccount(): Promise<ApiResponse<any>> {
    const response: AxiosResponse<ApiResponse<any>> = await this.api.delete('/user/account');
    return response.data;
  }

  // Bank endpoints
  async createLinkToken(): Promise<ApiResponse<PlaidLinkTokenResponse>> {
    const response: AxiosResponse<ApiResponse<PlaidLinkTokenResponse>> = await this.api.post('/bank/link-token');
    return response.data;
  }

  async exchangeToken(data: PlaidExchangeTokenRequest): Promise<ApiResponse<BankAccount[]>> {
    const response: AxiosResponse<ApiResponse<BankAccount[]>> = await this.api.post('/bank/exchange-token', data);
    return response.data;
  }

  async getBankAccounts(): Promise<ApiResponse<BankAccount[]>> {
    const response: AxiosResponse<ApiResponse<BankAccount[]>> = await this.api.get('/bank/accounts');
    return response.data;
  }

  async syncTransactions(accountId: string): Promise<ApiResponse<any>> {
    const response: AxiosResponse<ApiResponse<any>> = await this.api.post(`/bank/sync/${accountId}`);
    return response.data;
  }

  async removeBankAccount(accountId: string): Promise<ApiResponse<any>> {
    const response: AxiosResponse<ApiResponse<any>> = await this.api.delete(`/bank/accounts/${accountId}`);
    return response.data;
  }

  // Subscription endpoints
  async getSubscriptions(): Promise<ApiResponse<Subscription[]>> {
    const response: AxiosResponse<ApiResponse<Subscription[]>> = await this.api.get('/subscriptions');
    return response.data;
  }

  async getActiveSubscriptions(): Promise<ApiResponse<Subscription[]>> {
    const response: AxiosResponse<ApiResponse<Subscription[]>> = await this.api.get('/subscriptions/active');
    return response.data;
  }

  async getUpcomingCharges(days?: number): Promise<ApiResponse<any>> {
    const params = days ? { days } : {};
    const response: AxiosResponse<ApiResponse<any>> = await this.api.get('/subscriptions/upcoming', { params });
    return response.data;
  }

  async getMonthlyCost(): Promise<ApiResponse<{ monthlyCost: number }>> {
    const response: AxiosResponse<ApiResponse<{ monthlyCost: number }>> = await this.api.get('/subscriptions/monthly-cost');
    return response.data;
  }

  async detectSubscriptions(): Promise<ApiResponse<any>> {
    const response: AxiosResponse<ApiResponse<any>> = await this.api.post('/subscriptions/detect');
    return response.data;
  }

  async updateSubscription(id: string, data: Partial<Subscription>): Promise<ApiResponse<Subscription>> {
    const response: AxiosResponse<ApiResponse<Subscription>> = await this.api.put(`/subscriptions/${id}`, data);
    return response.data;
  }

  async cancelSubscription(id: string): Promise<ApiResponse<Subscription>> {
    const response: AxiosResponse<ApiResponse<Subscription>> = await this.api.delete(`/subscriptions/${id}`);
    return response.data;
  }

  // Notification endpoints
  async getNotifications(limit?: number): Promise<ApiResponse<Notification[]>> {
    const params = limit ? { limit } : {};
    const response: AxiosResponse<ApiResponse<Notification[]>> = await this.api.get('/notifications', { params });
    return response.data;
  }

  async getUnreadCount(): Promise<ApiResponse<{ unreadCount: number }>> {
    const response: AxiosResponse<ApiResponse<{ unreadCount: number }>> = await this.api.get('/notifications/unread-count');
    return response.data;
  }

  async markAsRead(id: string): Promise<ApiResponse<any>> {
    const response: AxiosResponse<ApiResponse<any>> = await this.api.put(`/notifications/${id}/read`);
    return response.data;
  }

  async markAllAsRead(): Promise<ApiResponse<any>> {
    const response: AxiosResponse<ApiResponse<any>> = await this.api.put('/notifications/read-all');
    return response.data;
  }

  // Dashboard endpoints
  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    const response: AxiosResponse<ApiResponse<DashboardStats>> = await this.api.get('/dashboard/stats');
    return response.data;
  }
}

export const apiService = new ApiService();
export default apiService;
