import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ListaComponent } from './deudas/lista/lista.component';
import { CrearComponent } from './deudas/crear/crear.component';
import { DetalleComponent } from './deudas/detalle/detalle.component';
import {HomeComponent} from './deudas/home/home/home.component'
import {AuthGuard} from './auth/guard/auth.guard'

export const routes: Routes = [
  {
    path: 'auth',
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
    ]
  },
  {
    path: 'deudas',
    canActivateChild: [AuthGuard],
    children: [
      { path: '', component: ListaComponent },
      { path: 'crear', component: CrearComponent },
      { path: 'home', component: HomeComponent },
      { path: ':id', component: DetalleComponent },
      
    ]
  },
  { path: '', redirectTo: 'deudas/home', pathMatch: 'full' },
{ path: '**', redirectTo: 'deudas/home' }
];
