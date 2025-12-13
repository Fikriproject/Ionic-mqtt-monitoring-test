import { Injectable } from '@angular/core';
import { MqttService, IMqttMessage } from 'ngx-mqtt';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class MqttData {

  constructor(private _mqttService: MqttService) { }

  get temperature$(): Observable<string> {
    return this._mqttService.observe('datasensor/topic').pipe(
      map((message: IMqttMessage) => message.payload.toString())
    );
  }

  get humidity$(): Observable<string> {
    return this._mqttService.observe('datasensor/humidity').pipe(
      map((message: IMqttMessage) => message.payload.toString())
    );
  }
}
