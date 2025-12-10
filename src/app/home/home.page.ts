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
  private subscription: Subscription | undefined;

  constructor(private mqttData: MqttData) { }

  ngOnInit() {
    this.subscription = this.mqttData.temperature$.subscribe(
      (temp) => {
        this.temperature = temp;
      },
      (error) => {
        console.error('MQTT Error:', error);
      }
    );
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
