import { Component, computed, input, InputSignal, OnInit, Signal } from '@angular/core';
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
  readonly deviceShortName: Signal<string> = computed(() => {
    let shortName: string = this.device().name

    if (shortName.length > 22) {
      shortName = shortName.slice(0, 22) +'...'
    }

    return shortName
  })
  readonly deviceImagePath: Signal<string> = computed(() => {
    return `assets/devices/${this.device().icon}.png`
  })

  constructor() {
  }

  ngOnInit() { }


  toggleDevice(device: Device, event: Event) {
    this.device().status = device.status
  }

}
