import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class ProductService {

  apiUrl = 'https://localhost:7212/api/Product';
  //  apiUrl = 'http://10.18.57.218/api/Product';

  constructor(private http: HttpClient) { }

  // getProducts() {
  //   return this.http.get(this.apiUrl);
  // }
  getProducts() {

  const token = localStorage.getItem('token');

  const headers = {
    Authorization: `Bearer ${token}`
  };

  return this.http.get(
    'https://localhost:7212/api/Product',
    { headers }
  );
}

  addProduct(data: any) {
    return this.http.post(this.apiUrl, data);
  }
  getProductById(id: number) {
  return this.http.get(`${this.apiUrl}/${id}`);
}

updateProduct(id: number, data: any) {
  return this.http.put(`${this.apiUrl}/${id}`, data);
}

deleteProduct(id: number) {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
getProductCount() {

  return this.http.get<number>(
    'https://localhost:7212/api/Product/count'
  );

}
}
