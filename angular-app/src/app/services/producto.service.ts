import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';
import { listaProductos } from '../data/producto.data';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  cargarProductos(): Producto[] {
    return listaProductos.map((producto) => ({ ...producto }));
  }
}
