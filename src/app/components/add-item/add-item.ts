import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ItemService } from '../../services/item';

@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-item.html',
  styleUrls: ['./add-item.css']
})
export class AddItemComponent {
  name: string = '';
  description: string = '';
  price!: number;
  category: string = '';
  condition: string = '';
  location: string = '';
  phone: string = '';
  file?: File;
  fileTouched: boolean = false;

  categories = ['Furniture', 'Home Decor', 'Tools & Materials'];
  conditions = ['New', 'Used', 'Refurbished'];

  constructor(private itemService: ItemService, private router: Router) {}

  onFileSelected(event: any) {
    this.fileTouched = true;
    this.file = event.target.files[0];
  }

  onSubmit(form: NgForm) {
    if (!form.valid || !this.file) {
      alert('Please fill all required fields and select an image.');
      return;
    }

    const phonePattern = /^[0-9]{10,15}$/;
    if (!phonePattern.test(this.phone)) {
      alert('Enter valid phone number (10-15 digits).');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.name);
    formData.append('description', this.description);
    formData.append('price', this.price.toString());
    formData.append('category', this.category);
    formData.append('condition', this.condition);
    formData.append('location', this.location);
    formData.append('phone', this.phone);
    formData.append('image', this.file);

    this.itemService.addItem(formData).subscribe({
      next: () => {
        alert('Item added successfully');
        this.router.navigate(['/dashboard/my-items']);
      },
      error: (err: any) => {
        console.error(err);
        alert('Failed to add item');
      }
    });
  }
}
