import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

import { Chart, registerables, scales } from 'chart.js'
Chart.register(...registerables);
@Component({
  selector: 'chart-average-component',
  imports: [],
  templateUrl: './chart-average.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartAverageComponent implements OnInit {

  public config:any = {
    type: 'bar',
    data: {
      labels:
      [
        'Primero',
        'Segundo',
        'Tercero',
        'Cuarto',
        'Quinto',
        'Sexto',
        'septimo'
      ],
      datasets: [
        {
          label: 'Noise',
          data: ['50','45','60','55','45', '85', '20'],
          backgroundColor: [
            'rgba(255, 99, 132, 0.2)',
            'rgba(255, 159, 64, 0.2)',
            'rgba(255, 205, 86, 0.2)',
            'rgba(75, 192, 192, 0.2)',
            'rgba(54, 162, 235, 0.2)',
            'rgba(153, 102, 255, 0.2)',
            'rgba(51, 203, 207, 0.2)'
          ],
          borderColor: [
            'rgb(255, 99, 132)',
            'rgb(255, 159, 64)',
            'rgb(255, 205, 86)',
            'rgb(75, 192, 192)',
            'rgb(54, 162, 235)',
            'rgb(153, 102, 255)',
            'rgb(21, 203, 257)'
          ],
          borderWidth: 1
        },
      ]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
        },
      }
    },
  };
  chart: any;
  ngOnInit(): void {
    this.chart = new Chart('AverageChart', this.config);
  }

}
