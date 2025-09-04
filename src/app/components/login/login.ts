import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  constructor(private router: Router, private authService: AuthService) {}

  onSubmit() {
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (res: any) => {
        if (res.token) {
          this.authService.saveToken(res.token);
          this.router.navigate(['/dashboard']); // الصفحة بعد تسجيل الدخول
        } else {
          alert('Login failed: no token returned');
        }
      },
      error: (err: any) => {
        console.error(err);
        alert('Invalid email or password');
      }
    });
  }
}
