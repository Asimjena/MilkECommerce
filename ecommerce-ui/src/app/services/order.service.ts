import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private apiUrl = 'https://localhost:7212/api/order';
  // private apiUrl = 'http://10.18.57.218/api/order';

  constructor(private http: HttpClient) {}
  private getHeaders() {

    const token =
      localStorage.getItem('token');

    return {

      Authorization:
      `Bearer ${token}`

    };

  }
  getOrders() {

    return this.http.get<any[]>(this.apiUrl,{
        headers: this.getHeaders()
      });

  }
updateOrderStatus(id: number, status: string) {

  return this.http.put(
    `${this.apiUrl}/status/${id}`,
    JSON.stringify(status),
    {
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );

}
  // TOTAL ORDERS COUNT

  getOrderCount() {

    return this.http.get<number>(

      `${this.apiUrl}/count`,

      {
        headers: this.getHeaders()
      }

    );

  }

  // TOTAL REVENUE

  getTotalRevenue() {

    return this.http.get<number>(

      `${this.apiUrl}/revenue`,

      {
        headers: this.getHeaders()
      }

    );

  }

  // ORDER DETAILS

  getOrderById(id: number) {

     const token =
    localStorage.getItem('token');
      const headers = {

    Authorization:
    `Bearer ${token}`

  };
    return this.http.get(

      `${this.apiUrl}/${id}`,

      {
        headers
      }

    );

  }
  getAllOrders() {

  const token =
    localStorage.getItem('token');

  const headers = {

    Authorization:
    `Bearer ${token}`

  };

  return this.http.get<any[]>(

    `${this.apiUrl}/admin/all`,

    { headers }

  );

}
}