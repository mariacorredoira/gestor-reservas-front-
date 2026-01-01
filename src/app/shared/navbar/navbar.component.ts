import {Component} from '@angular/core';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {AuthService} from '../../services/auth/auth.service';


@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  getUserInfoName(): string | undefined {
    return this.authService.getUser()?.name;
  }

  getUserInfoRole(): string | undefined {
    return this.authService.getUser()?.role;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/users/login']);
  }


}
