import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

import { Chart, registerables } from 'chart.js'
Chart.register(...registerables);
@Component({
  selector: 'chart-now-component',
  imports: [],
  templateUrl: './chart-now.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartNowComponent implements OnInit {

  public config:any = {
    type: 'line',
    data: {
      labels: ['6:30', '7:00', '7:30', '8:00', '2:05'],
      datasets: [
        {
          label: 'Noise',
          data: ['0','45','60','55','45'],
          backgroundColor: 'red',
        },
      ]
    },
    options: {
      responsive: true,
    },
  };
  chart: any;
  ngOnInit(): void {
    this.chart = new Chart('NowChart', this.config);
  }


}
