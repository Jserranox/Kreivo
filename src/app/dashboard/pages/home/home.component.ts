import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ChartNowComponent } from "../../components/chart-now/chart-now.component";
import { ChartAverageComponent } from "../../components/chart-average/chart-average.component";

@Component({
  selector: 'app-home',
  imports: [ChartNowComponent, ChartAverageComponent],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class HomeComponent { }
