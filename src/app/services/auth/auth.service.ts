import {Injectable} from '@angular/core';
import {UserDetailResponse} from '../../models/user-detail-response.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'jwt_token';
  private readonly USER = 'user';

  setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  setUser(user: UserDetailResponse): void {
    localStorage.setItem(this.USER, JSON.stringify(user));
  }

  getUser(): UserDetailResponse | null {
    const data = localStorage.getItem(this.USER);
    return data ? JSON.parse(data) as UserDetailResponse : null;
  }

  isLoggedIn(): boolean {
    return this.getToken() != null;
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }
}
