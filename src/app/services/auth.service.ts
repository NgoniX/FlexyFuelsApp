import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { StorageService } from './storage.service';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl + 'auth.php';
  private storage = inject(StorageService);
  
  // Signals
  currentUser = signal<any>(null);
  isLoggedIn = computed(() => !!this.currentUser());

  constructor(private http: HttpClient) {
    this.init();
  }

  async init() {
    const savedUser = await this.storage.get('flexy_user');
    if (savedUser) {
      this.currentUser.set(savedUser);
    }
  }

  login(identifier: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}?action=login`, { identifier, password }).pipe(
      tap(async (res: any) => {
        if (res.success) {
          this.currentUser.set(res.user);
          await this.storage.set('flexy_user', res.user);
        }
      })
    );
  }

  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}?action=register`, userData);
  }

  updateProfile(id: number, formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}?action=update_profile&id=${id}`, formData).pipe(
      tap(async (res: any) => {
        if (res.success) {
          this.currentUser.set(res.user);
          await this.storage.set('flexy_user', res.user);
        }
      })
    );
  }

  async logout() {
    this.currentUser.set(null);
    await this.storage.remove('flexy_user');
  }

  getProfilePic(pic: string | null | undefined): string {
    const filename = (!pic || pic === 'default-profile.png') ? 'default-profile.png' : pic;
    return `${environment.baseUrl}uploads/profile_pics/${filename}`;
  }
}
