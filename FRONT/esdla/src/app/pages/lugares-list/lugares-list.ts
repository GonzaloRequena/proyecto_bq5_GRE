import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiEsdla } from '../../services/apiesdla';
import { Lugar } from '../../models/tierra-media.model';
import { ModalDetail } from '../../components/modal-detail/modal-detail';

@Component({
  selector: 'app-lugares-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalDetail],
  templateUrl: './lugares-list.html',
  styleUrl: './lugares-list.css'
})
export class LugaresList implements OnInit {
  lugares = signal<Lugar[]>([]);
  seleccionado = signal<Lugar | null>(null);
  errorConexion = signal<boolean>(false);

  // Inyectamos el servicio como 'public' para acceder a sus métodos desde el HTML
  constructor(public apiService: ApiEsdla) {}

  ngOnInit(): void {
    this.cargarTodos();
  }

  cargarTodos() {
    this.apiService.getLugares().subscribe({
      next: (data) => this.lugares.set(data),
      error: () => this.errorConexion.set(true)
    });
  }

  // Lógica para filtrar por categoría
  filtrarPorTipo(event: any) {
    const tipo = event.target.value;
    if (tipo === 'todos') {
      this.cargarTodos();
    } else {
      this.apiService.getLugaresPorTipo(tipo).subscribe({
        next: (data) => this.lugares.set(data),
        error: () => this.errorConexion.set(true)
      });
    }
  }

  // Método para el botón de favoritos
  toggleFav(id: number, event: Event) {
    event.stopPropagation(); // Evita que se abra el modal al hacer clic en el corazón
    this.apiService.toggleFavorito(id);
  }

  verDetalle(lugar: Lugar) {
    this.seleccionado.set(lugar);
  }
}