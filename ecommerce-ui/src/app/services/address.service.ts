import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AddressService {

  apiUrl = 'https://localhost:7212/api/Address';
  // apiUrl = 'http://10.18.57.218/api/Address';
  constructor(private http: HttpClient) { }

  // GET USER ADDRESSES
  getAddresses(userId: number) {

    return this.http.get(
      `${this.apiUrl}/${userId}`
    );

  }

  // SAVE ADDRESS
  saveAddress(data: any) {

    return this.http.post(
      this.apiUrl,
      data
    );

  }

  // UPDATE ADDRESS
  updateAddress(data: any) {

    return this.http.put(
      this.apiUrl,
      data
    );

  }

  // DELETE ADDRESS
  deleteAddress(id: number) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}