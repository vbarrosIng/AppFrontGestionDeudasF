import { Component } from '@angular/core';
import { Route, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

@Component({
    standalone: true,
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss'],
    imports: [RouterModule, CommonModule, RouterModule]
})
export class NavbarComponent {

    constructor(private authService : AuthService, private router : Router){}

    logout(): void {
        this.authService.logout();
        this.router.navigate(['/auth/login']);

    }
}
