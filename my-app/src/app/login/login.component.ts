import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  error: string = '';   

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.auth.login(this.username, this.password).subscribe({
      next: (res) => {
        console.log(res);
        localStorage.setItem('token', res.token || res.accessToken);
        localStorage.setItem('role', res.role || res.roles?.[0]);
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.error = 'Invalid Credentials';
      }
    });
  }
}
