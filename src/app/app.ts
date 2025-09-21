import { Component } from '@angular/core';
import { SensorCardComponent } from './sensor-card/sensor-card';
import { SensorChartComponent } from './sensor-chart/sensor-chart';




@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    SensorCardComponent, 
    SensorChartComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  protected title = 'cockpit-dashboard';

  // Flags de exibição
  showTemperature: boolean = true;
  showEnergy: boolean = true;
  showSpeed: boolean = true;

  showTemperatureChart: boolean = true;
  showEnergyChart: boolean = true;
  showSpeedChart: boolean = true;


  energy: string = ""; 
  temperature: string = ""; 
  speed: string = "";  
}
