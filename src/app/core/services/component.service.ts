import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ComponentService {
  private apiUrl = `${environment.apiUrl}/components`;

  constructor(private http: HttpClient) {}

  getComponents(params: any): Observable<any> {
    let httpParams = new HttpParams();
    Object.keys(params).forEach(key => {
      if (params[key]) {
        httpParams = httpParams.append(key, params[key]);
      }
    });
    return this.http.get<any>(this.apiUrl, { params: httpParams });
  }
  
  getComponentById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  trackComponent(id: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/${id}/track`, {});
  }

  setPriceAlert(id: string, targetPrice: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${id}/alert`, { targetPrice });
  }
}