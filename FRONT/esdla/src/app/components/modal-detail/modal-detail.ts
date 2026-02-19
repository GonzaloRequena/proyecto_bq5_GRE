import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-detail.html',
  styleUrl: './modal-detail.css'
})
export class ModalDetail {
  @Input() data: any; // Recibe el personaje o lugar seleccionado
  @Output() close = new EventEmitter<void>(); // Evento para cerrar

  closeModal() {
    this.close.emit();
  }
}