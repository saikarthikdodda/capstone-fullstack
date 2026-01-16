import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { User } from '../user';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent implements OnInit{
  users: any[] = [];
  isAdmin = false;
  loggedInUsername = '';

  constructor(
    private userService: User,
    private auth: AuthService
  ) {}

  ngOnInit() {
    this.isAdmin = this.auth.isAdmin();
    this.loggedInUsername = this.auth.getUsername(); // logged-in admin
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe({
      next: res => this.users = res,
      error: err => console.error(err)
    });
  }

  // ✅ Only USER role can be toggled
  canToggle(user: any): boolean {
    return (
      this.isAdmin &&
      user.role === 'USER' 
    );
  }

  toggle(user: any) {

    
    if (user.username === this.loggedInUsername) {
      return;
    }

    
    if (this.isAdmin && user.role === 'ADMIN') {
      alert('Admins cannot deactivate other admins');
      return;
    }

    // ❌ Non-admin should never toggle
    if (!this.isAdmin) {
      return;
    }

    // ✅ Allowed: ADMIN → USER
    const newStatus = !user.active;

    this.userService.updateStatus(user.id, newStatus).subscribe({
      next: () => {
        user.active = newStatus;
      },
      error: err => {
        console.error(err);
        alert('Failed to update status');
      }
    });
  }
}
