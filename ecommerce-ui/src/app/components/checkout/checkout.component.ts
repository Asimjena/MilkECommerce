import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AddressService } from '../../services/address.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit {

  placingOrder = false;

  orderPlaced = false;

  cartItems: any[] = [];

  grandTotal: number = 0;

  userId: number = 0;

  order = {

    name: '',

    mobile: '',

    city: '',

    pincode: '',

    fullAddress: '',

    totalAmount: 0,

    items: [] as any[]

  };

  addresses: any[] = [];

  selectedAddress: any;

  showAddressForm = false;

  address = {

    addressId: 0,

    userId: 0,

    fullName: '',

    mobile: '',

    city: '',

    pincode: '',

    fullAddress: ''

  };

  constructor(

    private cartService: CartService,

    private http: HttpClient,

    private router: Router,

    private addressService: AddressService

  ) {}

  ngOnInit(): void {

    this.userId =
      Number(localStorage.getItem('userId'));

    this.cartItems =
      this.cartService.getCart();

    this.calculateTotal();

    this.loadAddresses();

  }

  loadAddresses() {

    this.addressService
      .getAddresses(this.userId)
      .subscribe((res: any) => {

        this.addresses = res;

        if (this.addresses.length > 0) {

          this.selectedAddress =
            this.addresses[0];

          this.order.name =
            this.selectedAddress.fullName;

          this.order.mobile =
            this.selectedAddress.mobile;

          this.order.city =
            this.selectedAddress.city;

          this.order.pincode =
            this.selectedAddress.pincode;

          this.order.fullAddress =
            this.selectedAddress.fullAddress;
        }
      });
  }

  saveAddress() {

    const data = {

      userId: this.userId,

      fullName: this.order.name,

      mobile: this.order.mobile,

      city: this.order.city,

      pincode: this.order.pincode,

      fullAddress: this.order.fullAddress

    };

    this.addressService
      .saveAddress(data)
      .subscribe(() => {

        alert('Address Saved');

        this.showAddressForm = false;

        this.loadAddresses();

      });
  }

  editAddress() {

    this.showAddressForm = true;

    this.order.name =
      this.selectedAddress.fullName;

    this.order.mobile =
      this.selectedAddress.mobile;

    this.order.city =
      this.selectedAddress.city;

    this.order.pincode =
      this.selectedAddress.pincode;

    this.order.fullAddress =
      this.selectedAddress.fullAddress;
  }

  selectAddress(item: any) {

    this.selectedAddress = item;

    this.order.name = item.fullName;

    this.order.mobile = item.mobile;

    this.order.city = item.city;

    this.order.pincode = item.pincode;

    this.order.fullAddress =
      item.fullAddress;
  }

  calculateTotal() {

    this.grandTotal =
      this.cartItems.reduce(

        (sum, item) =>

          sum + item.price * item.quantity,

        0

      );
  }

  // =========================
  // RAZORPAY PAYMENT
  // =========================

  payNow() {

    this.http.post(

      'https://localhost:7212/api/payment/create-order',

      this.grandTotal

    )

    .subscribe((order: any) => {

      const options = {

        key: 'rzp_test_SupZcXPjoJNSLE',

        amount: order.amount,

        currency: order.currency,

        name: 'ECommerce',

        description: 'Order Payment',

        order_id: order.id,

        handler: (response: any) => {

          console.log(
            'PAYMENT SUCCESS',
            response
          );

          alert(
            'Payment Successful'
          );

          // PLACE ORDER AFTER PAYMENT

          this.placeOrder();

        },

        prefill: {

          name: this.order.name,

          contact: this.order.mobile

        },

        theme: {

          color: '#0d6efd'

        }

      };

      const rzp =
        new (window as any)
        .Razorpay(options);

      rzp.open();

    });

  }

  // =========================
  // PLACE ORDER
  // =========================

  placeOrder() {
     // CART EMPTY VALIDATION

  if (
    this.cartItems.length === 0 ||
    this.grandTotal <= 0
  ) {

    alert(
      'Your cart is empty'
    );

    return;
  }
    // ADDRESS VALIDATION

  if (
    !this.order.name ||
    !this.order.mobile ||
    !this.order.city ||
    !this.order.pincode ||
    !this.order.fullAddress
  ) {

    alert(
      'Please fill delivery address'
    );

    return;
  }
    this.order.totalAmount =
      this.grandTotal;

    this.order.items =
      this.cartItems;

    console.log(
      "ORDER SENT:",
      this.order
    );

 const token =
  localStorage.getItem('token');

const headers = {

  Authorization:
    `Bearer ${token}`

};

this.http.post(

  'https://localhost:7212/api/order/place',

  this.order,

  { headers }
    )

    .subscribe({

      next: (res: any) => {

        console.log(
          "API RESPONSE:",
          res
        );

        alert(
          'Order placed successfully!'
        );

        localStorage.setItem(

          'grandTotal',

          this.grandTotal.toString()

        );

        this.orderPlaced = true;

        this.cartService.clearCart();

        this.cartItems = [];

        this.grandTotal = 0;

        this.order = {

          name: '',

          mobile: '',

          city: '',

          pincode: '',

          fullAddress: '',

          totalAmount: 0,

          items: [] as any[]

        };

        this.router.navigateByUrl(
          '/payment'
        );
      },

      error: (err: any) => {

        console.log(err);

        alert(

          err.error?.message ||

          'Order Failed'

        );
      }
    });
  }
}