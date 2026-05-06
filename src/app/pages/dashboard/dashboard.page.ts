import { Component, inject, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonIcon,
  IonAvatar, IonBadge, IonRefresher, IonRefresherContent
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  carOutline, businessOutline, buildOutline,
  personOutline, waterOutline, flashOutline,
  leafOutline, notificationsOutline, walletOutline
} from 'ionicons/icons';
import { DataService } from '../../services/data.service';
import { AuthService } from '../../services/auth.service';
import { ThemeService } from '../../services/theme.service';
import { Router, RouterModule } from '@angular/router';
import { environment } from '../../../environments/environment';
import { moonOutline, sunnyOutline } from 'ionicons/icons';
import { IonToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    IonContent, IonIcon,
    IonAvatar, IonBadge, IonRefresher, IonRefresherContent,
    IonToggle
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DashboardPage implements OnInit {
  public dataService = inject(DataService);
  public authService = inject(AuthService);
  public themeService = inject(ThemeService);
  public router = inject(Router);
  public env = environment;

  constructor() {
    addIcons({
      carOutline, businessOutline, buildOutline,
      personOutline, waterOutline, flashOutline,
      leafOutline, notificationsOutline, walletOutline,
      moonOutline, sunnyOutline
    });
  }

  ngOnInit() {
    this.refreshData();
  }

  refreshData(event?: any) {
    this.dataService.fetchFuelPrices().subscribe();
    this.dataService.fetchCars().subscribe();
    this.dataService.fetchGarages().subscribe();

    if (event) {
      event.target.complete();
    }
  }

  getFuelIcon(type: string) {
    switch (type.toLowerCase()) {
      case 'petrol': return 'water-outline';
      case 'diesel': return 'flash-outline';
      case 'lpg': return 'leaf-outline';
      default: return 'water-outline';
    }
  }

  getFuelColor(type: string) {
    switch (type.toLowerCase()) {
      case 'petrol': return 'primary';
      case 'diesel': return 'secondary';
      case 'lpg': return 'success';
      default: return 'medium';
    }
  }
}
