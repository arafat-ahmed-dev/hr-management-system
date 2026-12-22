import { Component, computed, signal } from '@angular/core';
import { Leave } from '../../models/leave';
import { Leaves } from '../../services/leaves';

@Component({
  imports: [],
  selector: 'app-leaves-list',
  styleUrl: './leaves-list.css',
  templateUrl: './leaves-list.html',
})
export class LeavesList {
  leaves = signal<Leave[]>([]);
  search = signal<string>('');
  filteredLeaves = computed(() => {
    const query = this.search().trim().toLowerCase();
    if (!query) {
      return this.leaves();
    }

    return this.leaves().filter((leave) =>
      [leave.employee, leave.reason, leave.status ? 'approved' : 'pending'].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  });
  constructor(private leaveService: Leaves) {}
  ngOnInit() {
    this.loadLeaves();
  }
  loadLeaves() {
    this.leaveService.getLeaves().subscribe((data) => this.leaves.set(data));
  }

  toggleStatus(leavesData: Leave) {
    this.leaveService.toggleStatus(leavesData.id!, !leavesData.status).subscribe(() => {
      this.leaves.update((list) =>
        list.map((data) =>
          data.id == leavesData.id ? { ...leavesData, status: !data.status } : data,
        ),
      );
    });
  }
}
