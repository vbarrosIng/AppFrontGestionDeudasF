import { Component, OnInit } from '@angular/core';
import { DeudasService } from '../../services/deudas.service';
import { Deuda } from '../../models/Deuda';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-lista',
  templateUrl: './lista.component.html',
  styleUrls: ['./lista.component.scss'],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule
  ]
})
export class ListaComponent implements OnInit {

  deudas: Deuda[] = [];
  estadoSeleccionado: number | null = null;
  mensajeError: string | null = null;

  constructor(private deudasService: DeudasService) { }

  ngOnInit(): void {
    this.cargarDeudas();
  }

  cargarDeudas(estado?: number): void {
    if (estado !== undefined && estado !== null) {
      this.deudasService.filtrarPorEstado(estado).subscribe({
        next: (data) => {
          this.deudas = data;
        },
        error: (err) => {
          console.error('Error al filtrar deudas:', err);
        }
      });
    } else {
      this.deudasService.listar().subscribe({
        next: (data) => {
          this.deudas = data;
          console.log(data)
        },
        error: (err) => {
          console.error('Error al obtener deudas:', err);
        }
      });
    }
  }

  pagar(deuda: Deuda): void {
    const deudaActualizada: Deuda = {
      ...deuda,
      estado: 2
    };

    this.deudasService.editar(deuda.id, deudaActualizada).subscribe({
      next: () => this.cargarDeudas(),
      error: err => {
        console.error('Error al pagar deuda', err);
        this.mensajeError = 'No se pudo pagar la deuda.';}
    });
  }

  // Llamado desde botones o select para aplicar filtro
  aplicarFiltro(estado: number | null): void {
    this.estadoSeleccionado = estado;
    this.cargarDeudas(estado ?? undefined);
  }
}
