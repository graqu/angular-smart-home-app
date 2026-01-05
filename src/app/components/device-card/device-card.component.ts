import { Component, input, InputSignal, OnInit } from '@angular/core';
import { Device } from 'src/app/interfaces/device';
import { IonCard, IonCol, IonThumbnail, IonToggle, IonLabel, IonText, IonNote } from "@ionic/angular/standalone";
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-device-card',
  templateUrl: './device-card.component.html',
  styleUrls: ['./device-card.component.scss'],
  imports: [IonCard, IonCol, IonThumbnail, IonToggle, IonLabel, IonText, IonNote, FormsModule],
})
export class DeviceCardComponent implements OnInit {

  readonly device: InputSignal<Device> = input.required()

  constructor() { }

  ngOnInit() { }


  toggleDevice(device: Device, event: Event) {
    this.device().status = device.status
  }

}
