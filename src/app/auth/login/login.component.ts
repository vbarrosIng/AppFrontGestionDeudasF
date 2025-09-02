import { CommonModule } from '@angular/common';
import { afterNextRender, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/LoginRequest';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  mensajeError: string = '';

  constructor(private authService: AuthService, private router: Router) { }

  login() {
    console.log({"email": this.email, "password" : this.password})
    this.authService.login({"email": this.email, "PassdHash" : this.password}).subscribe({
      next: (res) => {
        // Suponiendo que el token o usuario se guarda aquí
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('usuario', res.data.idUsuario);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error('Error al iniciar sesión', err);
        this.mensajeError = 'Usuario o contraseña incorrectos';
      }
    });
  }

  logout(){
    this.authService.logout()
    this.router.navigate(['/login']);
  }
}
