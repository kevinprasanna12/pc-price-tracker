import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BuildService {
  private apiUrl = `${environment.apiUrl}/builds`;

  constructor(private http: HttpClient) {}

  getUserBuilds(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
  
  getPublicBuilds(page: number = 1, limit: number = 10): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/public?page=${page}&limit=${limit}`);
  }

  getBuildById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  createBuild(buildData: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, buildData);
  }
  
  updateBuild(id: string, buildData: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, buildData);
  }

  deleteBuild(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  likeBuild(id: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/${id}/like`, {});
  }
}