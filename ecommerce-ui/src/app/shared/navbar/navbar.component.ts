import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule
  ],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  constructor(private router: Router) {}

  getRole(): string | null {

    return localStorage.getItem('role');

  }
  fullName: string = '';

ngOnInit(): void {

  this.fullName =
    localStorage.getItem('fullName') || '';

}

  logout() {
    //  sessionStorage.clear();
    localStorage.clear();
    localStorage.removeItem('token');

    localStorage.removeItem('role');

    this.router.navigate(['/login']);

  }

}