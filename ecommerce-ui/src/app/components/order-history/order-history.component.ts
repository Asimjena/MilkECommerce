import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule, RouterModule,FormsModule],
  templateUrl: './order-history.component.html',
  styleUrls: ['./order-history.component.css']
})
export class OrderHistoryComponent implements OnInit {

  orders: any[] = [];

  constructor(
    private orderService: OrderService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.loadOrders();

  }

  loadOrders() {

    this.orderService.getOrders()
      .subscribe({

        next: (res: any[]) => {

          console.log(res);

          this.orders = [...res];

          this.cd.detectChanges();

        },

        error: (err) => {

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