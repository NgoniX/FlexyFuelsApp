import { Injectable, inject } from '@angular/core';
import { Router, CanActivate } from '@angular/router';
import { StorageService } from '../services/storage.service';

@Injectable({
  providedIn: 'root'
})
export class IntroGuard implements CanActivate {
  private storage = inject(StorageService);
  private router = inject(Router);

  async canActivate(): Promise<boolean> {
    const hasSeenIntro = await this.storage.get('INTRO_SEEN');
    
    if (hasSeenIntro) {
      return true;
    } else {
      this.router.navigateByUrl('/intro', { replaceUrl: true });
      return false;
    }
  }
}
