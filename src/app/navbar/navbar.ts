import { Component, inject } from '@angular/core';
import { AuthService } from '../services/auth-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  private auth = inject(AuthService);

  logout() {
    this.auth.logout();
  }
}
