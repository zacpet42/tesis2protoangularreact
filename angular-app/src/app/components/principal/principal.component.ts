import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto.service';
import { CatalogoComponent } from '../catalogo/catalogo.component';
import { ItemCarrito } from '../../models/itemCarrito';
import { CarritoComponent } from '../carrito/carrito.component';

@Component({
  selector: 'app-principal',
  imports: [FormsModule, CatalogoComponent, CarritoComponent],
  templateUrl: './principal.component.html',
  styleUrl: './principal.component.css'
})
export class PrincipalComponent implements OnInit {
  listaProductos: Producto[] = [];
  productosCarrito: ItemCarrito[] = [];
  busqueda = '';
  confirmadas = false;
  readonly isEmbedded = window.self !== window.top;

  constructor(private servicio: ProductoService) {}

  ngOnInit(): void {
    this.listaProductos = this.servicio.cargarProductos();
    this.productosCarrito = this.cargarCitasGuardadas();
    this.confirmadas = this.productosCarrito.length > 0;
    this.notificarReact();
  }

  get productosFiltrados(): Producto[] {
    const termino = this.busqueda.trim().toLowerCase();
    if (!termino) {
      return this.listaProductos;
    }

    return this.listaProductos.filter((producto) =>
      `${producto.nombre} ${producto.medico} ${producto.descripcion}`
        .toLowerCase()
        .includes(termino)
    );
  }

  get idsSeleccionados(): number[] {
    return this.productosCarrito.map((item) => item.producto.id);
  }

  agregarCarrito(producto: Producto): void {
    const existeItem = this.productosCarrito.some(
      (item) => item.producto.id === producto.id
    );
    if (existeItem) {
      return;
    }

    this.productosCarrito = [
      ...this.productosCarrito,
      { producto: { ...producto }, cantidad: 1 }
    ];
    this.confirmadas = false;
    this.notificarReact();
  }

  eliminarItemCarrito(id: number): void {
    this.productosCarrito = this.productosCarrito.filter(
      (item) => item.producto.id !== id
    );
    this.confirmadas = false;
    this.notificarReact();
  }

  confirmarCitas(): void {
    this.confirmadas = true;
    localStorage.setItem(
      'citas-hospitalarias',
      JSON.stringify(this.productosCarrito)
    );
    this.notificarReact();
  }

  private notificarReact(): void {
    window.parent.postMessage(
      {
        type: 'angular-appointments',
        count: this.productosCarrito.length,
        confirmed: this.confirmadas,
      },
      '*'
    );
  }

  private cargarCitasGuardadas(): ItemCarrito[] {
    try {
      const citas = JSON.parse(
        localStorage.getItem('citas-hospitalarias') ?? '[]'
      );
      return Array.isArray(citas) ? citas : [];
    } catch {
      return [];
    }
  }
}
