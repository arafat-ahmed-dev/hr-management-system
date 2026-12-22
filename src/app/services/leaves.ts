import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Leave } from '../models/leave';
import { Observable } from 'rxjs';

@Service()
export class Leaves {
  private apiUrl = 'http://localhost:3000/leaves';
  private http = inject(HttpClient);
  constructor() {}

  getLeaves() {
    return this.http.get<Leave[]>(this.apiUrl);
  }

  toggleStatus(id: number, status: boolean): Observable<Leave> {
    return this.http.patch<Leave>(`${this.apiUrl}/${id}`, { status });
  }
}
