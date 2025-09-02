import { Component } from '@angular/core';
import { Deuda } from '../../models/Deuda';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DeudasService } from '../../services/deudas.service';

@Component({
  selector: 'app-crear',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './crear.component.html',
  styleUrl: './crear.component.scss'
})
// crear.component.ts
export class CrearComponent {

  IdUsuario = localStorage.getItem('usuario');

  deuda: any = {
    "usuarioId": this.IdUsuario,
    "total": 0,
    "estado": 0,
  };

  constructor(private deudasService: DeudasService, private router: Router) { }

  crear(): void {
    console.log("this.deuda")
    console.log(JSON.stringify(this.deuda))
    this.deudasService.crear(this.deuda).subscribe({
      next: () => this.router.navigate(['/deudas']),
      error: err => console.error('Error al crear deuda', err)
    });
  }

}
