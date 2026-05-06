import { Injectable, inject, signal } from '@angular/core';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private storage = inject(StorageService);
  darkMode = signal(false);

  async initialize() {
    const savedTheme = await this.storage.get('darkMode');
    if (savedTheme !== null) {
      this.setDarkMode(savedTheme);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
      this.setDarkMode(prefersDark.matches);
    }
  }

  toggleDarkMode() {
    this.setDarkMode(!this.darkMode());
  }

  setDarkMode(isDark: boolean) {
    this.darkMode.set(isDark);
    this.storage.set('darkMode', isDark);
    if (isDark) {
      document.body.classList.add('ion-palette-dark');
    } else {
      document.body.classList.remove('ion-palette-dark');
    }
  }
}
