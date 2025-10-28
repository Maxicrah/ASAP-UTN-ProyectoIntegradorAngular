import { CommonModule, DecimalPipe } from '@angular/common';
import { Component, computed, ElementRef, inject, ViewChild } from '@angular/core';
import { ProductStore } from '../../services/product-store';
import { CartStore } from '../../utils/store/cart-store';
import { UsdToArsPipe } from '../../pipes/usd-to-ars-pipe';
import { ToastSuccess } from '../modal/toast-success/toast-success';

@Component({
  selector: 'app-home',
  imports: [CommonModule,  UsdToArsPipe, ToastSuccess],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
    @ViewChild(ToastSuccess) toast!: ToastSuccess;


    constructor(private cart: CartStore) {}

addToCart(item: any) {
  const isApiProduct = !!item.usItemId || !!item.primaryOffer;

  const id =
    item.usItemId ??
    item.id ??
    item.name?.toLowerCase().replace(/\s+/g, '-') ?? 
    crypto.randomUUID();

  const normalized = {
    id, 
    name: item.name ?? 'Producto sin nombre',
    price: item.primaryOffer?.offerPrice ?? item.newPrice ?? item.price ?? 0,
    img: item.imageInfo?.thumbnailUrl ?? item.img ?? '/productos/default.png',
    quantity: 1,
    source: isApiProduct ? 'api' : 'local'
    
  };

  this.cart.addProduct(normalized);
      this.toast.show(`"${normalized.name}" agregado al carrito `);

}



  private store = inject(ProductStore);
  products = computed(() => this.store.products());
  loading = computed(() => this.store.loading());


  promos = [
    { name: 'Ravioles La Salteña EYM 450 Gr', oldPrice: 3789.99, newPrice: 2999.99, img: 'img/productos/Ravioles-La-Salteña-Espinaca-y-Muzzarela-450-Gr.webp' },
    { name: 'Ramen Arcor Sabor Carne 70gr', oldPrice: 1499.99, newPrice: 999.99, img: 'img/productos/PRODUCTO-LISTO.png' },
    { name: 'Arroz Gallo Oro 1kg', oldPrice: 2300.00, newPrice: 1899.99, img: 'img/productos/Arroz-Gallo-Oro-Estuche-x-1-Kg.webp' },
    { name: 'Aceite Natura 900ml', oldPrice: 4200.00, newPrice: 3599.99, img: 'img/productos/Aceite-Natura-Girasol-x-900-Cc.webp' },
    { name: 'Yerba Playadito Hierbas 500g ', oldPrice: 2500.00, newPrice: 1999.99, img: 'img/productos/playadito.png' },
    { name: 'Café cabrales en saquitos 18 un', oldPrice: 4400.00, newPrice: 3599.99, img: 'img/productos/cafe_cabrales_en_saquitos_18un.png'},
    { name: 'Pan Bimbo Blanco 400g', oldPrice: 5300.00, newPrice: 4299.99, img: 'img/productos/Pan-Bimbo-Liviano-Acti-Leche-400-Gr.webp' },
    { name: 'Azúcar Ledesma 1kg', oldPrice: 1500.00, newPrice: 1199.99, img: 'img/productos/ledesma.png' },
    { name: 'Papas Fritas Lays Clasicas x 85 gr', oldPrice: 2658.00, newPrice: 1999.99, img: 'img/productos/lays.png' },
    { name: 'Magdalenas Bimbo Chocolate DDL 190gr', oldPrice: 2166.00, newPrice: 1555.99, img: 'img/productos/Foto-productos.png' },
    { name: 'Pan Bimbo Blanco 610g', oldPrice: 7165.00, newPrice: 6499.99, img: 'img/productos/Pan-Bimbo-Blanco-550gr.png'},
    { name: 'Pan Pancho Bimbo 6 Un', oldPrice: 3600.00, newPrice: 3000.99, img: 'img/productos/pan-para-panchos-bimbo.png' },
  ];

  carrousel = [
    {img: 'img/slider1.png', name: "slider1"},
    {img: 'img/slider2.png', name: "slider2"},
    {img: 'img/slider3.png', name: "slider3"}
  ]

  
  categories= [
    {img: 'img/mascotas.jpg', name: "Mascotas"},
    {img: 'img/bebidas.jpg', name: "Gaseosas"},
    {img: 'img/lacteos.jpg', name: "Lácteos"},
    {img: 'img/almacen.png', name: "Almacén"},
    {img: 'img/limpieza.jpg', name: "Limpieza"}
  ]


  @ViewChild('scrollContainer', { static: false }) scrollContainer?: ElementRef;

  scrollLeft() {
    const container = document.querySelector('.overflow-auto') as HTMLElement;
    container.scrollBy({ left: -300, behavior: 'smooth' });
  }

  scrollRight() {
    const container = document.querySelector('.overflow-auto') as HTMLElement;
    container.scrollBy({ left: 300, behavior: 'smooth' });
  }

}
