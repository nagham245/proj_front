import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ItemService, Item } from '../../services/item';

@Component({
  selector: 'app-item-details',
  standalone: true,
imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './item-details.html',
  styleUrls: ['./item-details.css']
})
export class ItemDetailsComponent {
  item: Item | null = null;

  constructor(private route: ActivatedRoute, private itemService: ItemService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.itemService.getItemById(id).subscribe({
        next: (res) => this.item = res,
        error: (err) => console.error('Error fetching item:', err)
      });
    }
  }
}
