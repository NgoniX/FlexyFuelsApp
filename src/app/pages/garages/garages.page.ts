import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButtons, IonBackButton, IonCard, IonCardHeader,
  IonCardTitle, IonCardContent, IonIcon,
  IonSpinner, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { callOutline, locationOutline, mailOutline } from 'ionicons/icons';
import { DataService } from '../../services/data.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-garages',
  templateUrl: './garages.page.html',
  styleUrls: ['./garages.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButtons, IonBackButton, IonCard, IonCardHeader,
    IonCardTitle, IonCardContent, IonIcon,
    IonSpinner, IonButton
  ]
})
export class GaragesPage implements OnInit {
  public dataService = inject(DataService);
  public env = environment;
  loading = true;

  constructor() {
    addIcons({ callOutline, locationOutline, mailOutline });
  }

  ngOnInit() {
    this.dataService.fetchGarages().subscribe({
      next: () => this.loading = false,
      error: () => this.loading = false
    });
  }
}
