import { Component } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {

  constructor(private router: Router) {}

  isAuthPage(): boolean {

    return this.router.url === '/login' ||
           this.router.url === '/register';

  }

}