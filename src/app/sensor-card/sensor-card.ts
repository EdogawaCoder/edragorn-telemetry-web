import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-sensor-card',   
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sensor-card.html',
  styleUrls: ['./sensor-card.css']   
})
export class SensorCardComponent {             

  @Input() title: string = '';
  @Input() color: string = '#00eaff';

  // Valores numéricos
  @Input() energy: number | null = null; 
  @Input() temperature: number | null = null; 
  @Input() speed: number | null = null; 

  // Getter que resolve o que mostrar no HTML
  get displayValue(): string {
    if (this.energy !== null) {
      return `${this.energy}%`;
    }
    if (this.temperature !== null) {
      return `${this.temperature} °C`;
    }
    if (this.speed !== null) {
      return `${this.speed} km/h`;
    }
    return '--'; // fallback caso nada seja passado
  }
}
