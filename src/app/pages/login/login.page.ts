import { Component, inject, signal, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonButton, IonItem, IonInput,
  IonIcon, IonCard, IonCardContent, IonSpinner, IonToast,
  IonInputPasswordToggle
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailOutline, lockClosedOutline, personOutline, arrowForwardOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    IonContent, IonButton, IonItem, IonInput,
    IonIcon, IonCard, IonCardContent, IonSpinner, IonToast,
    IonInputPasswordToggle
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  identifier = '';
  password = '';
  loading = signal(false);
  showToast = signal(false);
  toastMessage = signal('');

  constructor() {
    addIcons({ mailOutline, lockClosedOutline, personOutline, arrowForwardOutline, eyeOutline, eyeOffOutline });
  }

  async login() {
    if (!this.identifier || !this.password) {
      this.toastMessage.set('Enter both username/email and password');
      this.showToast.set(true);
      return;
    }

    this.loading.set(true);
    this.authService.login(this.identifier, this.password).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.loading.set(false);
        this.toastMessage.set(err.error?.message || 'Login failed');
        this.showToast.set(true);
      }
    });
  }
}
