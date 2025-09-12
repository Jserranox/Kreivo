import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ChartNowComponent } from "../../components/chart-now/chart-now.component";
import { ChartAverageComponent } from "../../components/chart-average/chart-average.component";
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-home',
  imports: [ChartNowComponent, ChartAverageComponent],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class HomeComponent {

  private authService = inject(AuthService)

  public User = computed(() => this.authService.currentUser() )

}
