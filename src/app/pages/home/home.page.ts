import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons'
import { cloudOutline, add } from 'ionicons/icons'
import { IonContent, IonHeader, IonToolbar, IonButtons, IonAvatar, IonItem, IonText, IonLabel, IonCard, IonIcon, IonGrid, IonRow, IonCol, IonItemDivider, IonFab, IonFabButton } from '@ionic/angular/standalone';
import { RoomCardComponent } from "src/app/components/room-card/room-card.component";
import { Room } from 'src/app/interfaces/room';
import { ROOMS } from 'src/app/mock-data/room';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, CommonModule, FormsModule, IonButtons, IonAvatar, IonItem, IonText, IonLabel, IonCard, IonIcon, IonGrid, IonRow, IonCol, IonItemDivider, RoomCardComponent, IonFab, IonFabButton]
})
export class HomePage implements OnInit {
  readonly rooms: WritableSignal<Room[]> = signal([])


  constructor() {
    addIcons({
      cloudOutline, add
    })
  }

  ngOnInit() {
    this.rooms.set(ROOMS)
  }

}
