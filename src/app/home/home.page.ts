import { Component, OnInit, OnDestroy } from '@angular/core';
import { MqttData } from '../services/mqtt-data';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit, OnDestroy {
  temperature: string = '--';
  humidity: string = '--';
  private tempSubscription: Subscription | undefined;
  private humSubscription: Subscription | undefined;

  constructor(private mqttData: MqttData) { }

  ngOnInit() {
    this.tempSubscription = this.mqttData.temperature$.subscribe(
      (temp) => {
        this.temperature = temp;
      },
      (error) => {
        console.error('MQTT Temp Error:', error);
      }
    );

    this.humSubscription = this.mqttData.humidity$.subscribe(
      (hum) => {
        this.humidity = hum;
      },
      (error) => {
        console.error('MQTT Hum Error:', error);
      }
    );
  }

  ngOnDestroy() {
    if (this.tempSubscription) {
      this.tempSubscription.unsubscribe();
    }
    if (this.humSubscription) {
      this.humSubscription.unsubscribe();
    }
  }
}
