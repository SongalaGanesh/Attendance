import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AttendanceService } from '../../services/attendance.service';

@Component({
  selector: 'app-attendance-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendance-list.component.html',
  styleUrls: ['./attendance-list.component.css']
})
export class AttendanceListComponent implements OnInit {
  attendanceList = signal<any[]>([]);
  selectedDate = new Date().toISOString().substring(0, 10);

  constructor(private attendanceService: AttendanceService) {}

  ngOnInit() {
    this.loadAttendance();
  }

  loadAttendance() {
    this.attendanceService.getDailyAttendance(this.selectedDate).subscribe({
      next: (res) => {
        this.attendanceList.set(res.content || []);
      },
      error: (err) => console.error(err)
    });
  }

  onDateChange() {
    this.loadAttendance();
  }
}
