import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Match } from '../models/match';

@Injectable({ providedIn: 'root' })
export class MatchService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5262/api/Match';

  getByUser(userId: number): Observable<Match[]> {
    return this.http.get<Match[]>(`${this.apiUrl}/user/${userId}`);
  }
}
