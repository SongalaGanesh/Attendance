import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-summary.component.html',
  styleUrls: ['./dashboard-summary.component.css']
})
export class DashboardSummaryComponent implements OnInit {
  metrics = signal<any>({
    totalEmployees: 0,
    presentToday: 0,
    absentToday: 0,
    pendingLeaves: 0,
    monthlyPayrollAmount: 0
  });

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.fetchMetrics();
  }

  fetchMetrics() {
    this.dashboardService.getMetrics().subscribe({
      next: (data) => {
        this.metrics.set(data);
      },
      error: (err) => {
        console.error('Failed to load dashboard metrics:', err);
      }
    });
  }
}
