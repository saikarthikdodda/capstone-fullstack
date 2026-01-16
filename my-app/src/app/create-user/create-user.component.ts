import { Component } from '@angular/core';
import { User } from '../user';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-user',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './create-user.component.html',
  styleUrl: './create-user.component.scss'
})
export class CreateUserComponent {
  user = {
    username: '',
    email: '',
    password: '',
    role: ''
  };

  constructor(
    private userService: User,
    private router: Router
  ) {}

  submit(form: any) {
  if (form.invalid) {
    return; // 🚫 stop user creation
  }

  // ✅ only when valid
  this.userService.createUser(this.user).subscribe(() => {
    alert('User created successfully');
    this.router.navigate(['/dashboard/users']);
  });
}
}
