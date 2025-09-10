import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NavItems } from '../../interfaces/item.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {

  items = input.required<NavItems[]>()

}
