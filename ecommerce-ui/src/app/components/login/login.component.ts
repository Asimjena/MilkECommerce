import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  showError = false;

  errorMessage = '';

  loginData = {
    email: '',
    password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

login() {
localStorage.clear();
  // REMOVE SPACES

  this.loginData.email =
    this.loginData.email.trim();

  this.loginData.password =
    this.loginData.password.trim();

  // EMPTY VALIDATION

  if (
    !this.loginData.email ||
    !this.loginData.password
  ) {

    this.showError = true;

    this.errorMessage =
      'Email and Password are required';

    return;
  }

  // EMAIL FORMAT VALIDATION

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(this.loginData.email)) {

    this.showError = true;

    this.errorMessage =
      'Please enter valid email address';

    return;
  }

  // CALL LOGIN API

  this.authService.login(this.loginData)
    .subscribe({

      next: (res: any) => {

        this.showError = false;

        localStorage.setItem(
          'token',
          res.token
        );

        localStorage.setItem(
          'role',
          res.role
        );

        localStorage.setItem(
          'userId',
          res.userId
        );
        localStorage.setItem(
        'fullName',
        res.fullName
        );

        // ADMIN

        if (res.role === 'Admin') {

          this.router.navigate([
            '/admin-dashboard'
          ]);

        }

        // USER

        else {

          this.router.navigate([
            '/store'
          ]);

        }

      },

      error: (err: any) => {

        console.log(err);

        this.showError = true;

        // BACKEND 401

        if (err.status === 401) {

          this.errorMessage =
            'Invalid Email or Password';

        }

        // SERVER ERROR

        else if (err.status === 500) {

          this.errorMessage =
            'Server Error. Please try again';

        }

        // OTHER ERROR

        else {

          this.errorMessage =
            'Login Failed';

        }

      }

    });

}

}