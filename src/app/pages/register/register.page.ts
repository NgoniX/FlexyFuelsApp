import { Component, inject, signal, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonToolbar, 
  IonButton, IonItem, IonInput, 
  IonIcon, IonCard, IonCardContent, IonSpinner, IonToast,
  IonSelect, IonSelectOption, IonBackButton, IonButtons,
  IonInputPasswordToggle
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  mailOutline, lockClosedOutline, personOutline, 
  callOutline, carOutline, barChartOutline,
  cloudUploadOutline, documentTextOutline, imageOutline, cameraOutline,
  eyeOutline, eyeOffOutline
} from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    IonContent, IonHeader, IonToolbar, 
    IonButton, IonItem, IonInput, 
    IonIcon, IonCard, IonCardContent, IonSpinner, IonToast,
    IonSelect, IonSelectOption, IonBackButton, IonButtons,
    IonInputPasswordToggle
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class RegisterPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  registerData = {
    full_name: '',
    username: '',
    email: '',
    password: '',
    confirm_password: '',
    phone_number: '',
    vehicle_reg: '',
    monthly_consumption: ''
  };

  loading = signal(false);
  showToast = signal(false);
  toastMessage = signal('');

  companyIdFile: File | null = null;
  profilePicFile: File | null = null;

  constructor() {
    addIcons({ 
      mailOutline, lockClosedOutline, personOutline, 
      callOutline, carOutline, barChartOutline,
      cloudUploadOutline, documentTextOutline, imageOutline, cameraOutline,
      eyeOutline, eyeOffOutline
    });
  }

  onFileSelect(event: any, type: 'id' | 'pic') {
    const file = event.target.files[0];
    if (file) {
      if (type === 'id') this.companyIdFile = file;
      else this.profilePicFile = file;
    }
  }

  async register() {
    // Basic validation
    if (!this.registerData.full_name || !this.registerData.username || !this.registerData.email) {
      this.presentToast('Please fill in your basic details');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.registerData.email)) {
      this.presentToast('Please enter a valid email address');
      return;
    }

    if (!this.registerData.vehicle_reg) {
      this.presentToast('Vehicle registration is required');
      return;
    }

    if (this.registerData.password.length < 6) {
      this.presentToast('Password must be at least 6 characters');
      return;
    }

    if (this.registerData.password !== this.registerData.confirm_password) {
      this.presentToast('Passwords do not match');
      return;
    }

    if (!this.companyIdFile) {
      this.presentToast('Please upload your Company ID');
      return;
    }

    this.loading.set(true);

    const formData = new FormData();
    Object.keys(this.registerData).forEach(key => {
      formData.append(key, (this.registerData as any)[key]);
    });

    if (this.companyIdFile) formData.append('company_id', this.companyIdFile);
    if (this.profilePicFile) formData.append('profile_pic', this.profilePicFile);

    this.authService.register(formData).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.toastMessage.set('Registration successful! Please login.');
        this.showToast.set(true);
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.loading.set(false);
        this.toastMessage.set(err.error?.message || 'Registration failed');
        this.showToast.set(true);
      }
    });
  }

  presentToast(msg: string) {
    this.toastMessage.set(msg);
    this.showToast.set(true);
  }
}
