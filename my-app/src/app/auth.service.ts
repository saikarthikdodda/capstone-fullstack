import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // constructor() { }
  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    return this.http.post<any>('http://localhost:8081/api/auth/login', {
      username,
      password
    });
  }

  // ===== AUTH STATE =====

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.clear();
  }

  // ===== ROLE =====

  getRole(): string {
    return localStorage.getItem('role') || '';
  }

  isAdmin(): boolean {
    return this.getRole() === 'ADMIN';
  }

  // ===== USER INFO =====

  /**
   * Preferred method for ownership checks
   * Used for deal.createdBy comparison
   */
  getUsername(): string {
    return localStorage.getItem('username') || '';
  }

  /**
   * Optional: keep this if already used elsewhere
   * Not required for deal ownership logic
   */
  getUserId(): string {
    const token = this.getToken();
    if (!token) return '';

    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.sub; // depends on JWT structure
  }
}
