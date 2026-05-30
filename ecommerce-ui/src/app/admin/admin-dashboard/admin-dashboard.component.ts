import {Component,OnInit,ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  totalProducts: number = 0;
  totalOrders: number = 0;
  totalUsers: number = 0;
  totalRevenue: number = 0;

  constructor(
    private productService: ProductService,
    private orderService: OrderService,
    private authService: AuthService,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit(): void {

    this.loadProductCount();
      this.loadOrderCount();
        this.loadUserCount();

  this.loadRevenue();

  }

  loadProductCount() {

    this.productService.getProductCount()
      .subscribe({

        next: (res: number) => {

          console.log("COUNT:", res);

          this.totalProducts = res;

          this.cd.detectChanges();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }
  loadOrderCount() {

  this.orderService.getOrderCount()
    .subscribe({

      next: (res: number) => {

        console.log("ORDER COUNT:", res);

        this.totalOrders = res;

        this.cd.detectChanges();

      },

      error: (err) => {

        console.log(err);

      }

    });

}
loadUserCount() {

  this.authService.getUserCount()
    .subscribe({

      next: (res: number) => {

        console.log("USER COUNT:", res);

        this.totalUsers = res;

        this.cd.detectChanges();

      },

      error: (err:any) => {

        console.log(err);

      }

    });

}
loadRevenue() {

  this.orderService.getTotalRevenue()
    .subscribe({

      next: (res: number) => {

        console.log("REVENUE:", res);

        this.totalRevenue = res;

        this.cd.detectChanges();

      },

      error: (err) => {

        console.log(err);

      }

    });

}

}