import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  users: any[] = [];
  isReport: boolean = false;

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadUsers();

    // Detect Reports route
    if (this.router.url === '/reports') {
      this.isReport = true;
    }
  }

  loadUsers() {
    this.users = JSON.parse(localStorage.getItem('users') || '[]');
  }

  editUser(index: number) {
    this.router.navigate(['/edit', index]);
  }

  deleteUser(index: number) {
    this.users.splice(index, 1);
    localStorage.setItem('users', JSON.stringify(this.users));
    this.loadUsers();
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/']);
  }

  // Report Counters
  get totalUsers() {
    return this.users.length;
  }

  get activeUsers() {
    return this.users.filter(u => u.status === 'Active').length;
  }

  get inactiveUsers() {
    return this.users.filter(u => u.status === 'Inactive').length;
  }
}
