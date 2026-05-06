import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MechanicService {
  private apiUrl = environment.apiUrl + 'mechanic.php';

  constructor(private http: HttpClient) {}

  submitRequest(requestData: any) {
    return this.http.post(this.apiUrl, requestData);
  }
}
