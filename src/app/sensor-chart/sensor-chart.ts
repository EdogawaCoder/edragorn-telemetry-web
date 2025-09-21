import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';  
import { Chart, ChartConfiguration, registerables } from 'chart.js';

// Registrando todos os módulos do Chart.js
Chart.register(...registerables);

@Component({
  selector: 'app-sensor-chart',
  standalone: true,
  imports: [
    CommonModule,
    BaseChartDirective
  ],
  templateUrl: './sensor-chart.html',
  styleUrls: ['./sensor-chart.css']
})
export class SensorChartComponent {
  @Input() title: string = '';
  @Input() type: 'line' | 'gauge' | 'speed' = 'line';
  @Input() valueEnergy: number = 0;   // valor atual da energia
  @Input() speed: number = 0;         // valor atual da velocidade
  @Input() maxSpeed: number = 200;    // limite da velocidade

  // --- TEMPERATURE LINE CHART ---
  lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['10s', '20s', '30s', '40s', '50s'],
    datasets: [
      { 
        data: [22, 24, 26, 28, 29], 
        label: 'Temperature °C',
        borderColor: '#4da6ff',
        backgroundColor: 'rgba(77,166,255,0.3)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: '#00eaff' } // deixa a legenda no mesmo estilo neon
      }
    },
    scales: {
      x: { ticks: { color: '#00eaff' } },
      y: { ticks: { color: '#00eaff' } }
    }
  };

  // --- ENERGY GAUGE (doughnut) ---
  get gaugeChartData(): ChartConfiguration<'doughnut'>['data'] {
    return {
      labels: ['Energy', 'Remaining'],
      datasets: [
        {
          data: [this.valueEnergy, 100 - this.valueEnergy],
          backgroundColor: ['#4dff4d', '#333'], // verde = energia, cinza = restante
          borderWidth: 0
        }
      ]
    };
  }

  gaugeChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    cutout: '70%', // abre o meio
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    }
  };

  // --- SPEED GAUGE (doughnut) ---
  get speedChartData(): ChartConfiguration<'doughnut'>['data'] {
    return {
      // labels: ['Speed', 'Remaining'],
      datasets: [
        {
          data: [this.speed, this.maxSpeed - this.speed],
          backgroundColor: ['#4da6ff', '#333'], // azul = velocidade, cinza = restante
          borderWidth: 0
        }
      ]
    };
  }

  speedChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    cutout: '70%',
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {enabled: false}
    }
  };
}
