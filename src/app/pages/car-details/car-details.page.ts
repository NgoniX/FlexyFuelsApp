import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButtons, IonBackButton, IonIcon, IonBadge,
  IonButton, IonSkeletonText
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  cashOutline, calendarOutline, speedometerOutline, 
  colorPaletteOutline, carOutline, star, shareOutline,
  chatbubbleOutline, callOutline
} from 'ionicons/icons';
import { DataService } from '../../services/data.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-car-details',
  templateUrl: './car-details.page.html',
  styleUrls: ['./car-details.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButtons, IonBackButton, IonIcon, IonBadge,
    IonButton, IonSkeletonText
  ]
})
export class CarDetailsPage implements OnInit {
  private route = inject(ActivatedRoute);
  private dataService = inject(DataService);
  public env = environment;

  car = signal<any>(null);
  loading = signal(true);
  activeImage = signal<string>('');

  constructor() {
    addIcons({ 
      cashOutline, calendarOutline, speedometerOutline, 
      colorPaletteOutline, carOutline, star, shareOutline,
      chatbubbleOutline, callOutline
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.fetchDetails(parseInt(id));
    }
  }

  fetchDetails(id: number) {
    this.dataService.getCarDetails(id).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.car.set(res.data);
          this.activeImage.set(res.data.primary_image);
        }
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  setActiveImage(img: any) {
    const path = typeof img === 'string' ? img : img.image_path;
    this.activeImage.set(path);
  }
}
