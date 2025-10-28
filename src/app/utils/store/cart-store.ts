import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  img?: string;
  source?: 'api' | 'local';
}

@Injectable({ providedIn: 'root' })
export class CartStore {
  private items = signal<CartItem[]>([]);
  cartItems = this.items.asReadonly();

  totalQuantity = computed(() =>
    this.items().reduce((acc, it) => acc + (it.quantity || 0), 0)
  );

  totalAmount = computed(() =>
    this.items().reduce(
      (acc, it) => acc + (it.price || 0) * (it.quantity || 0),
      0
    )
  );

  private readonly USD_TO_ARS = 1300;

  private normalize(p: any): CartItem {
    let price = Number(p.price ?? 0);

    if (p.source === 'api') {
      price = price * this.USD_TO_ARS;
    }

    return {
      id: p.id,
      name: p.name,
      price,
      img: p.img,
      quantity: p.quantity ?? 1,
      source: p.source
    };
  }

  addProduct(pLike: any) {
    const p = this.normalize(pLike);
    const current = this.items();
    const existing = current.find(x => x.id === p.id);

    if (existing) {
      existing.quantity += p.quantity;
      this.items.set([...current]);
    } else {
      this.items.set([...current, p]);
    }
  }

  removeProduct(id: string) {
    this.items.set(this.items().filter(p => p.id !== id));
  }

  clearCart() {
    this.items.set([]);
  }
}
