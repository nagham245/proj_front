import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { ItemService, Item } from '../../services/item';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './item-list.html',
  styleUrls: ['./item-list.css']
})
export class ItemListComponent {
  items: Item[] = [];

  constructor(private itemService: ItemService) {}

  ngOnInit() {
    this.fetchItems();
  }

  fetchItems() {
    this.itemService.getAllItems().subscribe({
      next: (res: Item[]) => this.items = res,
      error: (err) => console.error('Error fetching items:', err)
    });
  }

  addToFavorites(item: Item) {
    const favorites = this.itemService.getFavoriteItems() || [];
    if (!favorites.some(i => i.id === item.id)) {
      this.itemService.addToFavorites(item);
      console.log(`${item.name} added to Favorites!`);
    } else {
      console.log(`${item.name} is already in Favorites.`);
    }
  }

  isFavorite(item: Item): boolean {
    const favorites = this.itemService.getFavoriteItems() || [];
    return favorites.some(i => i.id === item.id);
  }
}
