import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SideBarComponent } from "../../components/side-bar/side-bar.component";

@Component({
  selector: 'app-profile-page',
  imports: [SideBarComponent],
  templateUrl: './profile-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ProfilePageComponent { }
