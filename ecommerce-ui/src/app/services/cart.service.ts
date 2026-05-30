import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartKey = 'cart_items';

  constructor() {}

  getCart(): any[] {
    return JSON.parse(localStorage.getItem(this.cartKey) || '[]');
  }

  addToCart(product: any) {

    let cart = this.getCart();

    let existing = cart.find(x => x.productId === product.productId);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem(this.cartKey, JSON.stringify(cart));
  }

  removeFromCart(productId: number) {

    let cart = this.getCart().filter(x => x.productId !== productId);

    localStorage.setItem(this.cartKey, JSON.stringify(cart));
  }

  clearCart() {
    localStorage.removeItem(this.cartKey);
  }
}