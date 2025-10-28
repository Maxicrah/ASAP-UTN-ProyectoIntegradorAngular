import { Component, ViewChild } from '@angular/core';
import { CartStore } from '../../../utils/store/cart-store';
import { CommonModule } from '@angular/common';
import { UsdToArsPipe } from '../../../pipes/usd-to-ars-pipe';
import { ToastSuccess } from '../toast-success/toast-success';

@Component({
  selector: 'app-cart-modal',
  imports: [CommonModule, UsdToArsPipe, ToastSuccess],
  templateUrl: './cart-modal.html',
  styleUrl: './cart-modal.css'
})
export class CartModal {
  @ViewChild(ToastSuccess) toast!: ToastSuccess;

  constructor(public cart: CartStore) {}

  removeItem(id: string) {
    this.cart.removeProduct(id);
  }

 
 finalizePurchase() {
    if (this.cart.cartItems().length === 0) return;

    const modal = new (window as any).bootstrap.Modal(
      document.getElementById('purchaseSuccessModal')
    );
    modal.show();

    setTimeout(() => {
      this.cart.clearCart();
    }, 3000);
  }
  confirmClear() {
    this.cart.clearCart();
      this.toast.show('Carrito vaciado correctamente');

  }
 


}
