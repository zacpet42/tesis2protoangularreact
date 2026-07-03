import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ItemCarrito } from '../../models/itemCarrito';

@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.css'
})
export class CarritoComponent {
  @Input() productosCarrito: ItemCarrito[] = [];
  @Input() confirmadas = false;
  @Output() idEnvia = new EventEmitter<number>();
  @Output() confirmarEnvia = new EventEmitter<void>();

  eliminarItemCarrito(id: number): void {
    this.idEnvia.emit(id);
  }

  confirmar(): void {
    this.confirmarEnvia.emit();
  }
}
