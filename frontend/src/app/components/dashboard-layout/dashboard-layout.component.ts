import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.css']
})
export class DashboardLayoutComponent {
  todayDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  username = computed(() => {
    const user = this.authService.currentUser();
    return user ? user.username : 'User';
  });

  roleName = computed(() => {
    const user = this.authService.currentUser();
    if (!user || !user.roles || user.roles.length === 0) return 'Employee';
    const role = user.roles[0];
    return role.replace('ROLE_', '').replace('_', ' ');
  });

  constructor(private authService: AuthService) {}

  onLogout() {
    this.authService.logout();
  }
}
