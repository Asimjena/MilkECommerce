import {Component,OnInit,ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './admin-orders.component.html',
  styleUrls: ['./admin-orders.component.css']
})
export class AdminOrdersComponent implements OnInit {

  orders: any[] = [];

  constructor(
    private orderService: OrderService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.loadOrders();

  }

loadOrders() {

  this.orderService
    .getAllOrders()

    .subscribe({

      next: (res: any[]) => {

        console.log(res);

        this.orders = [...res];

        this.cd.detectChanges();

      },

      error: (err:any) => {

        console.log(err);

      }

    });

}

  updateStatus(order: any) {

    this.orderService
      .updateOrderStatus(
        order.orderId,
        order.orderStatus
      )
      .subscribe({

        next: () => {

          alert('Status Updated Successfully');

        },

        error: (err) => {

          console.log(err);

          alert('Update Failed');

        }

      });

  }

}