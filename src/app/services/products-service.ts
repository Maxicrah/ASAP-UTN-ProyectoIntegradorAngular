import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private apiUrl = 'https://axesso-walmart-data-service.p.rapidapi.com/wlm/walmart-search-by-keyword';
  private headers = new HttpHeaders({
    'x-rapidapi-key': 'c1898380a8mshf8af2989e632836p1c9ecajsned5ec4ea79da',
    'x-rapidapi-host': 'axesso-walmart-data-service.p.rapidapi.com'
  });

  constructor(private http: HttpClient) {}

  searchProducts(keyword: string): Observable<any> {
    const url = `${this.apiUrl}?keyword=${encodeURIComponent(keyword)}&page=1`;
    return this.http.get(url, { headers: this.headers });
  }
}
