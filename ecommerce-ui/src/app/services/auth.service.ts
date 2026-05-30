import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://localhost:7212/api/auth';
// private apiUrl = 'http://10.18.57.218:7212/api/auth';
  constructor(private http: HttpClient) { }

  login(data: any) {
    return this.http.post(
      `${this.apiUrl}/login`,
      data
    );
  }

  register(data: any) {
    return this.http.post(
      `${this.apiUrl}/register`,
      data
    );
  }
  getUserCount()
  {
    return this.http.get<number>(
      'https://localhost:7212/api/auth/count'
    );
  }
}