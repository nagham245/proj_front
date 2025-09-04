import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {

  constructor(private router: Router) {}
goToItemList() {
  this.router.navigate(['/dashboard/items']);
}

goToAddItem() {
  this.router.navigate(['/dashboard/add-item']);
}

goToMyItems() {
  this.router.navigate(['/dashboard/my-items']);
}


  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
