import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {
  name: string = '';
  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  onSubmit() {
    if (this.name && this.email && this.password) {
      localStorage.setItem('user', JSON.stringify({ name: this.name, email: this.email }));
      alert('Account created successfully!');
      this.router.navigate(['/login']);
    } else {
      alert('Please fill all fields');
    }
  }
}
