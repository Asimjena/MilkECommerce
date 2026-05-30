import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html'
})
export class PaymentComponent implements OnInit {

  paymentMethod = '';
  grandTotal = 0;
  loading = false;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {

    const total = localStorage.getItem('grandTotal');
    this.grandTotal = total ? JSON.parse(total) : 0;

    console.log('TOTAL AMOUNT:', this.grandTotal);
  }

  continuePayment() {

    if (!this.paymentMethod) {
      alert('Please select payment method');
      return;
    }

    if (this.grandTotal <= 0) {
      alert('Invalid Order Amount');
      return;
    }

    if (this.paymentMethod === 'COD') {

      alert('Order Confirmed Successfully');
      this.router.navigateByUrl('/orders');
      return;
    }

    this.payOnline();
  }

  payOnline() {

    this.loading = true;

    this.http.post(
      'https://localhost:7212/api/payment/create-order',
      { amount: this.grandTotal }
    )
    .subscribe({

      next: (order: any) => {

        console.log('RAZORPAY ORDER:', order);

        const options: any = {

         key: environment.razorpayKey,

          order_id: order.id,   // ✅ FIXED

          amount: order.amount, // already in paise
          currency: order.currency,

          name: 'ECommerce',
          description: 'Order Payment',

          prefill: {
            name: 'Asim Jena',
            email: 'asim@test.com',
            contact: '9876543210'
          },

          theme: {
            color: '#198754'
          },

          handler: (response: any) => {

            console.log('PAYMENT SUCCESS:', response);

            const verifyBody = {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature
            };

            this.http.post(
              'https://localhost:7212/api/payment/verify',
              verifyBody
            )
            .subscribe({

              next: () => {

                alert('Payment Successful');

                this.router.navigateByUrl('/order-success');

              },

              error: (err) => {

                console.log('VERIFY ERROR:', err);
                alert('Payment verification failed');

              }

            });
          },

          modal: {

            ondismiss: () => {

              console.log('Payment cancelled');
              this.loading = false;

            }

          }
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();

        this.loading = false;

      },

      error: (err) => {

        console.log('PAYMENT ERROR:', err);
        alert('Payment Failed');

        this.loading = false;
      }

    });
  }
}