import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonToolbar, IonTitle, 
  IonButtons, IonBackButton, IonItem, IonInput, 
  IonTextarea, IonButton, IonIcon, IonCard, 
  IonCardContent, IonSpinner, IonToast, IonDatetime,
  IonModal, IonLabel, IonDatetimeButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { buildOutline, timeOutline, locationOutline, carOutline, personOutline } from 'ionicons/icons';
import { MechanicService } from '../../services/mechanic.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-mechanic',
  templateUrl: './mechanic.page.html',
  styleUrls: ['./mechanic.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle, 
    IonButtons, IonBackButton, IonItem, IonInput, 
    IonTextarea, IonButton, IonIcon, IonCard, 
    IonCardContent, IonSpinner, IonToast, IonDatetime,
    IonModal, IonLabel, IonDatetimeButton
  ]
})
export class MechanicPage {
  private mechanicService = inject(MechanicService);
  private authService = inject(AuthService);

  requestData = {
    full_name: this.authService.currentUser()?.full_name || '',
    email: this.authService.currentUser()?.email || '',
    phone: this.authService.currentUser()?.phone_number || '',
    location: '',
    vehicle_make: '',
    vehicle_model: '',
    vehicle_year: '',
    mileage: '',
    registration_number: this.authService.currentUser()?.vehicle_reg || '',
    service_type: '',
    description: '',
    appointment_datetime: new Date().toISOString()
  };

  loading = signal(false);
  showToast = signal(false);
  toastMessage = signal('');

  constructor() {
    addIcons({ buildOutline, timeOutline, locationOutline, carOutline, personOutline });
  }

  async submitRequest() {
    this.loading.set(true);
    this.mechanicService.submitRequest(this.requestData).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.toastMessage.set('Mechanic request submitted successfully!');
        this.showToast.set(true);
      },
      error: (err) => {
        this.loading.set(false);
        this.toastMessage.set('Failed to submit request');
        this.showToast.set(true);
      }
    });
  }
}
