import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButtons, IonBackButton, IonIcon, IonList, IonItem, IonLabel,
  IonSpinner
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  personOutline, mailOutline, callOutline,
  carOutline, logOutOutline, settingsOutline,
  shieldCheckmarkOutline, helpCircleOutline,
  cameraOutline
} from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButtons, IonBackButton, IonIcon, IonList, IonItem, IonLabel,
    IonSpinner
  ]
})
export class ProfilePage {
  public authService = inject(AuthService);
  private router = inject(Router);
  public env = environment;
  
  updatingPic = false;

  constructor() {
    addIcons({
      personOutline, mailOutline, callOutline,
      carOutline, logOutOutline, settingsOutline,
      shieldCheckmarkOutline, helpCircleOutline,
      cameraOutline
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    const user = this.authService.currentUser();
    
    if (file && user) {
      this.updatingPic = true;
      const formData = new FormData();
      formData.append('profile_pic', file);
      // Include existing required fields for update_profile API
      formData.append('full_name', user.full_name);
      formData.append('email', user.email);

      this.authService.updateProfile(user.id, formData).subscribe({
        next: (res) => {
          this.updatingPic = false;
        },
        error: (err) => {
          this.updatingPic = false;
          console.error('Failed to update profile pic', err);
        }
      });
    }
  }

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }
}
