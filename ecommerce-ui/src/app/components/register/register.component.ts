import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-register',
   standalone: true,
   imports: [CommonModule,  RouterLink, FormsModule],
  templateUrl: './register.component.html',
    styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  registerData  = {
    fullName: '',
    email: '',
    password: '',
    mobile: ''
  };

  constructor(private authService: AuthService, private router: Router) {}

  register() {
     this.authService.register(this.registerData)
     .subscribe({
      next: (res) => {
        alert('Registration successful');
         this.router.navigate(['/login']);
      },
     error: (err: HttpErrorResponse) => {
        console.log(err.message);
      }
    });
  }
}