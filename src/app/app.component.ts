import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'gestor-deudas';

  constructor(public authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    const token = this.authService.getToken();
    const isLoginPage = this.router.url.includes('/auth/login');

    if (!token && !isLoginPage) {
      this.router.navigate(['/auth/login']);
    }
  }
}
