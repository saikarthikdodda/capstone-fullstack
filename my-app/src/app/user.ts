import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class User {
  private USERS_URL = 'http://localhost:8081/api/admin/users';
  private CREATE_URL = 'http://localhost:8081/api/admin/create';

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) {}

  private headers() {
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.auth.getToken()}`
      })
    };
  }

  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.USERS_URL, this.headers());
  }

  createUser(user: any): Observable<any> {
    return this.http.post(this.CREATE_URL, user, this.headers());
  }
   updateStatus(userId: string, active: boolean): Observable<any> {
    return this.http.put(
      `${this.USERS_URL}/${userId}/status?active=${active}`,
      {},
      this.headers()
    );
  }
}
