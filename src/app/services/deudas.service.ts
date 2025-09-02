import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Deuda } from '../models/Deuda';
import { Router } from '@angular/router';

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class DeudasService {
  private apiUrl = 'https://localhost:7012/api/Deudas';

  constructor(private http: HttpClient,
    private router: Router
  ) { }

  

  listar(): Observable<Deuda[]> {

    var IdUsuario = localStorage.getItem('usuario')
    return this.http.get<ApiResponse<Deuda[]>>(`${this.apiUrl}/GetDeudas/${IdUsuario}`).pipe(
      map(res => res.data)
    );
  }

  filtrarPorEstado(estado: number): Observable<Deuda[]> {
    const params = new HttpParams().set('estado', estado.toString());
    return this.http.get<Deuda[]>(this.apiUrl, { params });
  }

  obtenerPorId(id: string): Observable<Deuda> {
    return this.http.get<Deuda>(`${this.apiUrl}/${id}`);
  }

  crear(deuda: Deuda): Observable<Deuda> {
    return this.http.post<Deuda>(this.apiUrl + '/insertdeuda', deuda);
  }

  editar(id: string, deuda: Deuda): Observable<any> {
    console.log(JSON.stringify(deuda))
    console.log(id)
    return this.http.post(`${this.apiUrl}/UpdateDeuda`, deuda);
  }

  eliminar(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
