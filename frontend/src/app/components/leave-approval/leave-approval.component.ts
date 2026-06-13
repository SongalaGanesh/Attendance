import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveService } from '../../services/leave.service';

@Component({
  selector: 'app-leave-approval',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './leave-approval.component.html',
  styleUrls: ['./leave-approval.component.css']
})
export class LeaveApprovalComponent implements OnInit {
  leaves = signal<any[]>([]);
  selectedStatus = 'PENDING';

  constructor(private leaveService: LeaveService) {}

  ngOnInit() {
    this.loadLeaves();
  }

  loadLeaves() {
    this.leaveService.getLeaves(this.selectedStatus).subscribe({
      next: (res) => {
        this.leaves.set(res.content || []);
      },
      error: (err) => console.error(err)
    });
  }

  onStatusChange() {
    this.loadLeaves();
  }

  getStatusClass(status: string) {
    if (status === 'APPROVED') return 'status-approved';
    if (status === 'REJECTED') return 'status-rejected';
    return 'status-pending';
  }

  onAction(id: number, approve: boolean) {
    const actionName = approve ? 'APPROVE' : 'REJECT';
    const remarks = window.prompt(`Enter remarks to ${actionName} this leave:`);
    
    if (remarks === null) return; // cancelled

    const action = approve 
      ? this.leaveService.approveLeave(id, remarks || 'Approved')
      : this.leaveService.rejectLeave(id, remarks || 'Rejected');

    action.subscribe({
      next: () => this.loadLeaves(),
      error: (err) => alert(err.error?.message || 'Failed to update leave request status.')
    });
  }
}
