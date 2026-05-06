import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButtons, IonBackButton, IonCard, IonCardHeader,
  IonCardTitle, IonCardContent, IonBadge, IonIcon,
  IonSearchbar, IonSkeletonText, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cashOutline, calendarOutline, star, arrowForwardOutline } from 'ionicons/icons';
import { DataService } from '../../services/data.service';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cars',
  templateUrl: './cars.page.html',
  styleUrls: ['./cars.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButtons, IonBackButton, IonCard, IonCardHeader,
    IonCardTitle, IonCardContent, IonBadge, IonIcon,
    IonSearchbar, IonSkeletonText, IonButton
  ]
})
export class CarsPage implements OnInit {
  public dataService = inject(DataService);
  private router = inject(Router);
  public env = environment;
  
  loading = signal(true);
  searchTerm = signal('');

  filteredCars = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.dataService.cars();
    return this.dataService.cars().filter(car => 
      car.name.toLowerCase().includes(term) || 
      car.description.toLowerCase().includes(term)
    );
  });

  constructor() {
    addIcons({ cashOutline, calendarOutline, star, arrowForwardOutline });
  }

  ngOnInit() {
    this.dataService.fetchCars().subscribe({
      next: () => this.loading.set(false),
      error: () => this.loading.set(false)
    });
  }

  handleSearch(event: any) {
    this.searchTerm.set(event.detail.value || '');
  }

  viewDetails(car: any) {
    this.router.navigate(['/tabs/cars', car.id]);
  }

  stripHtml(html: string) {
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }
}
