import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';

import { NavbarComponent } from './shared/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    RouterOutlet,
    CommonModule,
    NavbarComponent
  ],

  templateUrl: './app.html'
})
export class App {

  showNavbar = false;

  constructor(private router: Router) {

    this.router.events.subscribe(event => {

      if (event instanceof NavigationEnd) {

        const url = event.url;

        this.showNavbar =
          url !== '/login' &&
          url !== '/register';

      }

    });

  }

}