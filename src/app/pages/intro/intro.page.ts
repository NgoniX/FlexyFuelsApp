import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { StorageService } from '../../services/storage.service';
import { addIcons } from 'ionicons';
import { arrowForwardOutline, checkmarkOutline } from 'ionicons/icons';

@Component({
  selector: 'app-intro',
  templateUrl: './intro.page.html',
  styleUrls: ['./intro.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton, IonIcon, CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class IntroPage {
  private router = inject(Router);
  private storage = inject(StorageService);

  slides = [
    {
      title: 'Welcome to FlexyFuels',
      description: 'The smartest way to manage your fuel consumption and find the best prices.',
      image: 'assets/img/intro1.jpg'
    },
    {
      title: 'Find Nearby Services',
      description: 'Locate the best garages and mechanics in your area with just a few taps.',
      image: 'assets/img/intro2.png'
    },
    {
      title: 'Save on Every Litre',
      description: 'Monitor live fuel prices and get exclusive discounts on your next refill.',
      image: 'assets/img/intro3.jpg'
    }
  ];

  constructor() {
    addIcons({ arrowForwardOutline, checkmarkOutline });
  }

  async finish() {
    await this.storage.set('INTRO_SEEN', true);
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
