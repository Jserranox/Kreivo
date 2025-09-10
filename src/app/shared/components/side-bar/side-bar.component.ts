import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NavItems } from '../../interfaces/item.interface';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from "../navbar/navbar.component";

@Component({
  selector: 'side-bar',
  imports: [RouterLink, NavbarComponent],
  templateUrl: './side-bar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideBarComponent {

   navbarItems = signal<NavItems[]>([
    {name: 'Inicio', route:'/dashboard', icon: 'fa-solid fa-house'},
    {name: 'Cerrar sesion', route:'/auth', icon: 'fa-solid fa-arrow-right-from-bracket'},
  ])

}
