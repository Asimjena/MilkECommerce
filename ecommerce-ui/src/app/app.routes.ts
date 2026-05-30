import { Routes } from '@angular/router';

import { AddProductComponent } from './components/add-product/add-product.component';
import { EditProductComponent } from './components/edit-product/edit-product.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductStoreComponent } from './components/product-store/product-store.component';
import { CartComponent } from './components/cart/cart.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { OrderHistoryComponent } from './components/order-history/order-history.component';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { OrderDetailsComponent } from './components/order-details/order-details.component';
import { AdminOrdersComponent } from './components/admin-orders/admin-orders.component';
import { PaymentComponent } from './components/payment/payment.component';
import { OrderSuccessComponent } from './components/order-success/order-success.component';

import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { AdminProductsComponent } from './admin/admin-products/admin-products.component';

import { adminGuard } from './guards/admin-guard';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  // DEFAULT
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // AUTH
  {
    path: 'login',
    component: LoginComponent,
    data: { hideNavbar: true }
  },

  {
    path: 'register',
    component: RegisterComponent,
    data: { hideNavbar: true }
  },

  // USER ROUTES
  {
    path: 'store',
    component: ProductStoreComponent,
    canActivate: [authGuard]
  },

  {
    path: 'cart',
    component: CartComponent,
    canActivate: [authGuard]
  },

  {
    path: 'checkout',
    component: CheckoutComponent,
    canActivate: [authGuard]
  },

  {
    path: 'orders',
    component: OrderHistoryComponent,
    canActivate: [authGuard]
  },

  {
    path: 'payment',
    component: PaymentComponent,
    canActivate: [authGuard]
  },

  {
    path: 'order-success',
    component: OrderSuccessComponent,
    canActivate: [authGuard]
  },

  {
    path: 'order-details/:id',
    component: OrderDetailsComponent,
    canActivate: [authGuard]
  },

  // ADMIN ROUTES
  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent,
    canActivate: [adminGuard]
  },

  {
    path: 'admin-products',
    component: AdminProductsComponent,
    canActivate: [adminGuard]
  },

  {
    path: 'add-product',
    component: AddProductComponent,
    canActivate: [adminGuard]
  },

  {
    path: 'edit-product/:id',
    component: EditProductComponent,
    canActivate: [adminGuard]
  },

  {
    path: 'admin-orders',
    component: AdminOrdersComponent,
    canActivate: [adminGuard]
  },

  // PRODUCT LIST
  {
    path: 'products',
    component: ProductListComponent,
    canActivate: [adminGuard]
  },
  {
  path: 'forgot-password',
  loadComponent: () =>
    import('./pages/forgot-password/forgot-password.component')
    .then(m => m.ForgotPasswordComponent)
}

];