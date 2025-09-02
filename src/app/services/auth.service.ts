import { Injectable } from "@angular/core";
import { Usuario } from "../models/Usuario";
import { HttpClient } from "@angular/common/http";
import { LoginRequest } from "../models/LoginRequest";
import { Observable, tap } from "rxjs";
import { LoginResponse } from "../models/LoginResponse";
import { Router } from "@angular/router";

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'https://localhost:7012/api/usuarios/loginusuario';

  constructor(private http: HttpClient, private router : Router) { }

  login(usuario: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl, usuario).pipe(
      tap((response) => {
        if (response.success && response.data.token) {
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('userEmail', response.data.email);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  canActivate(): boolean {
    const token = this.getToken();
    if (token) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}
