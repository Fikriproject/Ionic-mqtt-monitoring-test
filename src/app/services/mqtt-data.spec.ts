import { TestBed } from '@angular/core/testing';

import { MqttData } from './mqtt-data';

describe('MqttData', () => {
  let service: MqttData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MqttData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
