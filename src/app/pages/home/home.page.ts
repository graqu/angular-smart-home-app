import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons'
import { cloudOutline } from 'ionicons/icons'
import { IonContent, IonHeader, IonToolbar, IonButtons, IonAvatar, IonItem, IonText, IonLabel, IonCard, IonIcon, IonGrid, IonRow, IonCol, IonItemDivider } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, CommonModule, FormsModule, IonButtons, IonAvatar, IonItem, IonText, IonLabel, IonCard, IonIcon, IonGrid, IonRow, IonCol, IonItemDivider]
})
export class HomePage implements OnInit {

  constructor() {
    addIcons({
      cloudOutline
    })
  }

  ngOnInit() {
  }

}
