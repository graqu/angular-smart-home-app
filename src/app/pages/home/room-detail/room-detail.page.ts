import { Component, computed, inject, OnInit, Signal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonCol, IonRow, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonFab, IonFabButton, IonIcon } from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { ROOMS } from 'src/app/mock-data/room';
import { Room } from 'src/app/interfaces/room';
import { DEVICES } from 'src/app/mock-data/device';
import { Device } from 'src/app/interfaces/device';
import { DeviceCardComponent } from "src/app/components/device-card/device-card.component";

@Component({
  selector: 'app-room-detail',
  templateUrl: './room-detail.page.html',
  styleUrls: ['./room-detail.page.scss'],
  standalone: true,
  imports: [IonIcon, IonContent, IonRow, IonCol, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonBackButton, DeviceCardComponent, IonFab, IonFabButton]
})
export class RoomDetailPage implements OnInit {

  room = signal<Room | null>(null)
  allDevices = signal<Device[] | null>(null)

  devices: Signal<Device[]> = computed(() => {
    const allDevices = this.allDevices()

    if (this.room() && allDevices) {
      return allDevices.filter(device => device.roomId === this.room()?.id)
    } else {
      return []
    }

  })

  private route = inject(ActivatedRoute)

  constructor() { }

  ngOnInit() {
    const roomId = this.route.snapshot.paramMap.get('id')

    if (roomId) {
      this.loadData(+roomId)
    }

  }

  loadData(roomId: number) {
    const room = ROOMS.find(room => room.id === roomId)

    if (room) {
      this.room.set(room)
      this.allDevices.set(DEVICES)
    } else {
      console.error('room not found')
    }

  }

}
