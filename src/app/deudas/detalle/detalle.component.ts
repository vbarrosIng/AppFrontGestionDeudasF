import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DeudasService } from '../../services/deudas.service';
import { Deuda } from '../../models/Deuda';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  standalone : true,
  selector: 'app-detalle',
  templateUrl: './detalle.component.html',
  styleUrls: ['./detalle.component.scss'],
  imports :  [CommonModule, FormsModule, RouterModule]
})
export class DetalleComponent implements OnInit {
  deuda!: Deuda;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private deudasService: DeudasService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.deudasService.obtenerPorId(id).subscribe({
        next: (data: Deuda) => (this.deuda = data),
        error: (err: any) => console.error('Error al obtener deuda', err)
      });
    }
  }

  guardar(): void {
    this.deudasService.editar(this.deuda.id, this.deuda).subscribe({
      next: () => this.router.navigate(['/deudas']),
      error: (err : any) => console.error('Error al guardar', err)
    });
  }

  eliminar(): void {
    if (confirm('¿Estás seguro de eliminar esta deuda?')) {
      this.deudasService.eliminar(this.deuda.id).subscribe({
        next: () => this.router.navigate(['/deudas']),
        error: (err : any) => console.error('Error al eliminar', err)
      });
    }
  }
}
