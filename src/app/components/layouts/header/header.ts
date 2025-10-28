import { Component, inject } from '@angular/core';
import { ProductStore } from '../../../services/product-store';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CartModal } from '../../modal/cart-modal/cart-modal';
import { CartStore } from '../../../utils/store/cart-store';
import { Login } from '../../login/login/login';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule, FormsModule, CartModal, ReactiveFormsModule, Login, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  
  private fb = inject(FormBuilder);
  private productStore = inject(ProductStore);
  cart = inject(CartStore);

  searchForm = this.fb.group({
    keyword: ['']
  });

  constructor(private store: ProductStore) {}

    onSearch() {
    const keyword = this.searchForm.value.keyword?.trim();
    if (!keyword) return;

    this.productStore.search(keyword);
  }
navItems = [
  { label: 'Categorías', icon: 'bi bi-list text-danger', highlight: false, route: '/' },
  { label: 'Ofertas', icon: 'bi bi-star-fill', highlight: true, route: '/' },
  { label: 'Novedades / Muebles', icon: 'bi bi-box-seam text-danger', highlight: false, route: '/' },
  { label: 'Puntos de entrega', icon: 'bi bi-truck text-danger', highlight: false, route: '/' },
  { label: 'Cómo comprar', icon: 'bi bi-question-circle text-danger', highlight: false, route: '/como-comprar' },
  { label: 'Catálogo', icon: 'bi bi-journal text-danger', highlight: false, route: '/' },
  { label: 'Ayuda', icon: 'bi bi-whatsapp text-success', highlight: false, route: '/' },
];


}
