import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButtons, IonBackButton, IonIcon, IonButton,
  IonItem, IonLabel, IonInput, IonAvatar,
  IonLoading, IonToast
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  personOutline, mailOutline, callOutline, 
  carOutline, cameraOutline, checkmarkCircleOutline
} from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-account-details',
  templateUrl: './account-details.page.html',
  styleUrls: ['./account-details.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButtons, IonBackButton, IonIcon, IonButton,
    IonItem, IonLabel, IonInput, IonAvatar,
    IonLoading, IonToast
  ]
})
export class AccountDetailsPage implements OnInit {
  public authService = inject(AuthService);
  public env = environment;

  userData = {
    full_name: '',
    email: '',
    phone_number: '',
    vehicle_reg: ''
  };

  selectedFile: File | null = null;
  previewUrl: string | null = null;
  loading = signal(false);
  showToast = signal(false);
  toastMessage = signal('');
  toastColor = signal('success');

  constructor() {
    addIcons({ 
      personOutline, mailOutline, callOutline, 
      carOutline, cameraOutline, checkmarkCircleOutline
    });
  }

  ngOnInit() {
    const user = this.authService.currentUser();
    if (user) {
      this.userData = {
        full_name: user.full_name,
        email: user.email,
        phone_number: user.phone_number || '',
        vehicle_reg: user.vehicle_reg || ''
      };
      this.previewUrl = this.authService.getProfilePic(user.profile_pic);
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.previewUrl = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (!this.userData.full_name || !this.userData.email) {
      this.presentToast('Name and Email are required', 'danger');
      return;
    }

    this.loading.set(true);
    const formData = new FormData();
    formData.append('full_name', this.userData.full_name);
    formData.append('email', this.userData.email);
    formData.append('phone_number', this.userData.phone_number);
    formData.append('vehicle_reg', this.userData.vehicle_reg);
    
    if (this.selectedFile) {
      formData.append('profile_pic', this.selectedFile);
    }

    const user = this.authService.currentUser();
    if (user) {
      this.authService.updateProfile(user.id, formData).subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success) {
            this.presentToast('Profile updated successfully', 'success');
          } else {
            this.presentToast(res.message || 'Update failed', 'danger');
          }
        },
        error: (err) => {
          this.loading.set(false);
          this.presentToast('Server error. Please try again.', 'danger');
        }
      });
    }
  }

  presentToast(msg: string, color: string) {
    this.toastMessage.set(msg);
    this.toastColor.set(color);
    this.showToast.set(true);
  }
}
