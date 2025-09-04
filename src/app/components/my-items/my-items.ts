import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Item, ItemService } from '../../services/item';

@Component({
  selector: 'app-my-items',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './my-items.html',
  styleUrls: ['./my-items.css']
})
export class MyItemsComponent {
  items: Item[] = [];
  editingItemId: string | null = null;
  editFormData: any = {};
  selectedFile: File | null = null;

  constructor(private itemService: ItemService) {}

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    this.itemService.getMyItems().subscribe({
      next: (res: Item[]) => this.items = res,
      error: (err) => console.error('Error fetching my items:', err)
    });
  }

  deleteItem(id: string) {
    if (!confirm('Are you sure you want to delete this item?')) return;

    this.itemService.deleteItem(id).subscribe({
      next: () => this.loadItems(),
      error: (err) => console.error('Error deleting item:', err)
    });
  }

  startEdit(item: Item) {
    this.editingItemId = item.id;
    this.editFormData = { ...item };
  }

  cancelEdit() {
    this.editingItemId = null;
    this.editFormData = {};
    this.selectedFile = null;
  }

  handleFileInput(event: any) {
    const file = event.target.files[0];
    if (file) this.selectedFile = file;
  }

  saveEdit() {
    if (!this.editingItemId) return;

    const formData = new FormData();
    formData.append('name', this.editFormData.name);
    formData.append('description', this.editFormData.description || '');
    formData.append('price', this.editFormData.price);
    formData.append('category', this.editFormData.category || '');
    formData.append('condition', this.editFormData.condition || '');
    formData.append('location', this.editFormData.location || '');
    formData.append('phone', this.editFormData.phone || '');
    if (this.selectedFile) formData.append('image', this.selectedFile);

    this.itemService.updateItem(this.editingItemId, formData).subscribe({
      next: () => {
        this.cancelEdit();
        this.loadItems();
      },
      error: (err) => console.error('Error updating item:', err)
    });
  }
}
