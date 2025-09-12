import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { NavItems } from '../../interfaces/item.interface';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {

  items = input.required<NavItems[]>()

  private authService = inject(AuthService);

  onLogout() {
    this.authService.Logout();
  }

}
