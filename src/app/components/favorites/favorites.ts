import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ItemService, Item } from '../../services/item';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './favorites.html',
  styleUrls: ['./favorites.css']
})
export class FavoritesComponent {
  favoriteItems: Item[] = [];

  constructor(private itemService: ItemService) {}

  ngOnInit() {
    this.loadFavorites();
  }

  loadFavorites() {
    this.favoriteItems = this.itemService.getFavoriteItems();
  }

  removeFromFavorites(itemId: string) {
    this.itemService.removeFromFavorites(itemId);
    this.loadFavorites(); // إعادة تحميل القائمة بعد الحذف
  }
}
