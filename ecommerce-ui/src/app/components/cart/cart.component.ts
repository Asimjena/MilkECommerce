import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  cartItems: any[] = [];
  grandTotal: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.cartService.getCart();
    this.calculateTotal();
  }

  increaseQty(item: any) {
    item.quantity++;
    this.updateCart();
  }

  decreaseQty(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
    }
    this.updateCart();
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
    this.loadCart();
  }

  clearCart() {
    this.cartService.clearCart();
    this.loadCart();
  }

  updateCart() {
    localStorage.setItem('cart_items', JSON.stringify(this.cartItems));
    this.calculateTotal();
  }

  calculateTotal() {
    this.grandTotal = this.cartItems.reduce((sum, item) =>
      sum + (item.price * item.quantity), 0
    );
  }
}