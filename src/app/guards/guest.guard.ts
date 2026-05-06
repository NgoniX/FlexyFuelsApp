import { Injectable, inject } from '@angular/core';
import { Router, CanActivate } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { StorageService } from '../services/storage.service';

@Injectable({
  providedIn: 'root'
})
export class GuestGuard implements CanActivate {
  private authService = inject(AuthService);
  private storage = inject(StorageService);
  private router = inject(Router);

  async canActivate(): Promise<boolean> {
    const savedUser = await this.storage.get('flexy_user');
    
    if (savedUser) {
      this.router.navigate(['/home'], { replaceUrl: true });
      return false;
    } else {
      return true;
    }
  }
}
