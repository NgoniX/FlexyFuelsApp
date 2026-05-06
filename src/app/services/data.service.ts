import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = environment.apiUrl + 'data.php';

  // Signals
  fuelPrices = signal<any[]>([]);
  cars = signal<any[]>([]);
  garages = signal<any[]>([]);

  constructor(private http: HttpClient) { }

  fetchFuelPrices() {
    return this.http.get(`${this.apiUrl}?action=fuel_prices`).pipe(
      tap((res: any) => {
        if (res.success) this.fuelPrices.set(res.data);
      })
    );
  }

  fetchCars() {
    return this.http.get(`${this.apiUrl}?action=cars`).pipe(
      tap((res: any) => {
        if (res.success) this.cars.set(res.data);
      })
    );
  }

  fetchGarages() {
    return this.http.get(`${this.apiUrl}?action=garages`).pipe(
      tap((res: any) => {
        if (res.success) this.garages.set(res.data);
      })
    );
  }

  getCarDetails(id: number) {
    return this.http.get(`${this.apiUrl}?action=car_details&id=${id}`);
  }
}
