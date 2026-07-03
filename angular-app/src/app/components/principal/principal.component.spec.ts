import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrincipalComponent } from './principal.component';

describe('PrincipalComponent', () => {
  let component: PrincipalComponent;
  let fixture: ComponentFixture<PrincipalComponent>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [PrincipalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrincipalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add and remove an appointment', () => {
    component.agregarCarrito(component.listaProductos[0]);
    expect(component.productosCarrito.length).toBe(1);

    component.eliminarItemCarrito(component.listaProductos[0].id);
    expect(component.productosCarrito.length).toBe(0);
  });
});
