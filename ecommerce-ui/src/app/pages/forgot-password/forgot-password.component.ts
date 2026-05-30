import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot-password',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],

  templateUrl: './forgot-password.component.html',

  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {

  email: string = '';

  successMessage: string = '';

  errorMessage: string = '';

  sendResetLink() {

    this.email = this.email.trim();

    // EMPTY

    if (!this.email) {

      this.errorMessage =
        'Email is required';

      this.successMessage = '';

      return;
    }

    // EMAIL FORMAT

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.email)) {

      this.errorMessage =
        'Please enter valid email';

      this.successMessage = '';

      return;
    }

    // SUCCESS

    this.errorMessage = '';

    this.successMessage =
      'Password reset link sent successfully';

    console.log(this.email);

  }

}