import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SaveWatchProfile, WatchProfile } from '../models/watch-profile';

@Injectable({ providedIn: 'root' })
export class WatchProfileService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5262/api/WatchProfile';

  // READ: all profiles for one user
  getByUser(userId: number): Observable<WatchProfile[]> {
    return this.http.get<WatchProfile[]>(`${this.apiUrl}/user/${userId}`);
  }

  // READ: one profile
  getById(id: number): Observable<WatchProfile> {
    return this.http.get<WatchProfile>(`${this.apiUrl}/${id}`);
  }

  // CREATE
  create(profile: SaveWatchProfile): Observable<void> {
    return this.http.post<void>(this.apiUrl, profile);
  }

  // UPDATE
  update(profile: SaveWatchProfile): Observable<void> {
    return this.http.put<void>(this.apiUrl, profile);
  }

  // DELETE
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
