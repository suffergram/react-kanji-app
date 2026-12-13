import { httpClient, type HttpClient } from '../api/http-client';
import type { UserType } from '../types/user-type';

export class AuthService {
  private readonly client: HttpClient;

  constructor(client: HttpClient) {
    this.client = client;
  }

  me() {
    return this.client.get<UserType>('/auth/me');
  }

  login(email: string, password: string) {
    return this.client.post<UserType>('/auth/login', { email, password });
  }

  register(email: string, password: string) {
    return this.client.post<UserType>('/auth/register', { email, password });
  }

  logout() {
    return this.client.post<void>('/auth/logout');
  }
}

export const authService = new AuthService(httpClient);
