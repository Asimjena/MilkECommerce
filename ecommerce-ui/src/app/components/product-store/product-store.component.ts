import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-store',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-store.component.html',
  styleUrls: ['./product-store.component.css']
})
export class ProductStoreComponent implements OnInit {

  products: any[] = [];

  loading = true;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private cd: ChangeDetectorRef,
     private router: Router
  ) { }

  ngOnInit(): void {

    this.getAllProducts();

  }

  getAllProducts() {

    this.productService.getProducts()
      .subscribe({

        next: (res: any) => {

          console.log("PRODUCTS:", res);

          this.products = res;

          this.loading = false;

          // FORCE UI REFRESH
          this.cd.detectChanges();

        },

        error: (err: any) => {

          console.log("API ERROR:", err);

          this.loading = false;

          this.cd.detectChanges();

        }

      });

  }

  addToCart(product: any) {

    this.cartService.addToCart(product);

    alert('Product Added To Cart');
    this.router.navigate(['/cart']);
  }

}