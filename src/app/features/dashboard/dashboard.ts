import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  totalEmployees = signal<number>(0);
  totalLeaves = signal<number>(0);
}
