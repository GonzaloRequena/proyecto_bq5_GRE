import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiEsdla } from '../../services/apiesdla';
import { Personaje } from '../../models/tierra-media.model';
import { ModalDetail } from '../../components/modal-detail/modal-detail';

@Component({
  selector: 'app-personajes-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalDetail],
  templateUrl: './personajes-list.html',
  styleUrl: './personajes-list.css'
})
export class PersonajesList implements OnInit {
  personajes = signal<Personaje[]>([]);
  terminoBusqueda = '';
  seleccionado = signal<Personaje | null>(null);

  constructor(public apiService: ApiEsdla) {} // 'public' para usarlo en el HTML

  ngOnInit(): void {
    this.cargar();
  }

  cargar() {
    this.apiService.getPersonajes().subscribe(data => this.personajes.set(data));
  }

  buscar() {
    if (!this.terminoBusqueda.trim()) return this.cargar();
    this.apiService.buscarPersonaje(this.terminoBusqueda).subscribe(data => this.personajes.set(data));
  }

  toggleFav(id: number, event: Event) {
    event.stopPropagation(); // Evita que se abra el modal al dar a favoritos
    this.apiService.toggleFavorito(id);
  }

  verDetalle(p: Personaje) {
    this.seleccionado.set(p);
  }
}