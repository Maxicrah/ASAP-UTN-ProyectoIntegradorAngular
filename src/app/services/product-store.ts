import { Injectable, signal } from '@angular/core';
import { ProductsService } from './products-service';

@Injectable({
  providedIn: 'root'
})
export class ProductStore {
  
    products = signal<any[]>([]);
    loading = signal(false);

    constructor(private api: ProductsService) {}

  search(keyword: string) {
  if (!keyword.trim()) return;

  this.loading.set(true);
  this.api.searchProducts(keyword).subscribe({
    next: (res) => {
      console.log('response:', res);

      const items = res?.item?.props?.pageProps?.initialData?.searchResult?.itemStacks?.[0]?.items || [];

      console.log('productos:', items);
      this.products.set(items);
      this.loading.set(false);
    },
    error: (err) => {
      console.error('Error al buscar productos', err);
      this.loading.set(false);
    }
  });
}



}
