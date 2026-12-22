import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/employee';

@Service()
export class Employee {
  private http = inject(HttpClient);
  private apiURL = 'http://localhost:3000/employees';
  constructor() {}

  getEmployees() {
    return this.http.get<any[]>(this.apiURL);
  }

  addEmployes(user: User): Observable<User> {
    return this.http.post<User>(this.apiURL, user);
  }

  editEmployee(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiURL}/${id}`, user);
  }

  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }
}
