import { httpClient, type HttpClient } from '../api/http-client';
import type { UserType } from '../types/user-type';

export class UserService {
  private readonly client: HttpClient;

  constructor(client: HttpClient) {
    this.client = client;
  }

  // null removes the nickname
  updateProfile(displayName: string | null) {
    return this.client.patch<UserType>('/users/me', { displayName });
  }

  changePassword(currentPassword: string, newPassword: string) {
    return this.client.patch<void>('/users/me/password', {
      currentPassword,
      newPassword,
    });
  }

  changeEmail(email: string, currentPassword: string) {
    return this.client.patch<UserType>('/users/me/email', {
      email,
      currentPassword,
    });
  }

  deleteAccount(currentPassword: string) {
    return this.client.delete<void>('/users/me', { currentPassword });
  }

  uploadAvatar(avatar: File) {
    return this.client.put<UserType>('/users/me/avatar', avatar);
  }

  deleteAvatar() {
    return this.client.delete<UserType>('/users/me/avatar');
  }
}

export const userService = new UserService(httpClient);
