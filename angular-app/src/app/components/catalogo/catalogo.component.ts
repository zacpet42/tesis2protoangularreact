import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-catalogo',
  imports: [],
  templateUrl: './catalogo.component.html',
  styleUrl: './catalogo.component.css'
})
export class CatalogoComponent {
  @Input() listaProductos: Producto[] = [];
  @Input() seleccionados: number[] = [];
  @Output() productoEnvia = new EventEmitter<Producto>();

  agregarCarrito(producto: Producto): void {
    this.productoEnvia.emit(producto);
  }

  estaSeleccionado(id: number): boolean {
    return this.seleccionados.includes(id);
  }
}
