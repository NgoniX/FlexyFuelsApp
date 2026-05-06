import { Injectable, inject } from '@angular/core';
import { Router, CanActivate } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { StorageService } from '../services/storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  private authService = inject(AuthService);
  private storage = inject(StorageService);
  private router = inject(Router);

  async canActivate(): Promise<boolean> {
    // Wait for auth initialization if needed
    const savedUser = await this.storage.get('flexy_user');
    
    if (savedUser) {
      // Sync the signal just in case init hasn't finished
      if (!this.authService.currentUser()) {
        this.authService.currentUser.set(savedUser);
      }
      return true;
    } else {
      this.router.navigate(['/login'], { replaceUrl: true });
      return false;
    }
  }
}
