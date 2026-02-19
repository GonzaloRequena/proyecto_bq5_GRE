import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError, delay, finalize } from 'rxjs';
import { Personaje, Lugar } from '../models/tierra-media.model';

@Injectable({
  providedIn: 'root'
})
export class ApiEsdla {
  private apiUrl = 'http://localhost:3000/api';

  // Signal para gestionar favoritos globalmente
  favoritos = signal<number[]>(this.obtenerFavsDeLocal());

  // Signal para controlar el estado de carga
  cargando = signal<boolean>(false);

  constructor(private http: HttpClient) { }

  // --- MÉTODOS DE LA API ---
  getPersonajes(): Observable<Personaje[]> {
    this.cargando.set(true); // Activamos el estado de carga
    return this.http.get<Personaje[]>(`${this.apiUrl}/personajes`).pipe(
      delay(1000), // Forzamos 1 segundo para notar el efecto de carga
      finalize(() => this.cargando.set(false)), // Se apaga al terminar (éxito o error)
      catchError(this.handleError)
    );
  }

  getLugares(): Observable<Lugar[]> {
    this.cargando.set(true); // Activamos el estado de carga
    return this.http.get<Lugar[]>(`${this.apiUrl}/lugares`).pipe(
      delay(1000), // Forzamos 1 segundo para notar el efecto de carga
      finalize(() => this.cargando.set(false)), // Se apaga al terminar (éxito o error)
      catchError(this.handleError)
    );
  }

  getLugaresPorTipo(tipo: string): Observable<Lugar[]> {
    return this.http.get<Lugar[]>(`${this.apiUrl}/lugares/tipo/${tipo}`).pipe(catchError(this.handleError));
  }

  buscarPersonaje(nombre: string): Observable<Personaje[]> {
    return this.http.get<Personaje[]>(`${this.apiUrl}/personajes/buscar/${nombre}`).pipe(catchError(this.handleError));
  }

  // --- LÓGICA DE FAVORITOS (LocalStorage) ---
  private obtenerFavsDeLocal(): number[] {
    const res = localStorage.getItem('favs_esdla');
    return res ? JSON.parse(res) : [];
  }

  toggleFavorito(id: number): void {
    let actuales = this.favoritos();
    if (actuales.includes(id)) {
      actuales = actuales.filter(favId => favId !== id);
    } else {
      actuales = [...actuales, id];
    }
    this.favoritos.set(actuales);
    localStorage.setItem('favs_esdla', JSON.stringify(actuales));
  }

  esFavorito(id: number): boolean {
    return this.favoritos().includes(id);
  }

  private handleError(error: any) {
    console.error('Error de conexión:', error);
    return throwError(() => new Error('Error de conexión con el servidor.'));
  }
}