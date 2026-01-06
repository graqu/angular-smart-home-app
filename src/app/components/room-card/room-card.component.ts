import { Component, computed, input, InputSignal, OnInit, Signal } from '@angular/core';
import { Room } from 'src/app/interfaces/room';
import { IonCard, IonCol, IonAvatar, IonLabel, IonNote } from "@ionic/angular/standalone";
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';

@Component({
  selector: 'app-room-card',
  templateUrl: './room-card.component.html',
  styleUrls: ['./room-card.component.scss'],
  imports: [IonCard, RouterLink, IonCol, IonAvatar, IonLabel, IonNote],
})
export class RoomCardComponent implements OnInit {

  readonly room: InputSignal<Room> = input.required()
  readonly href: Signal<(string | number)[]> = computed(() => ['/', 'home', 'room-detail', this.room().id])
  readonly imagePath: Signal<string> = computed(() => `assets/rooms/${this.room().image}`)

  constructor() {
    addIcons({
      add
    })
  }

  ngOnInit() { }

}
