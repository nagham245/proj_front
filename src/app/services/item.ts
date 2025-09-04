import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Item {
  id: string;  // لازم يكون موجود
  name: string;
  description: string;
  price: number;
  category?: string;
  condition?: string;
  location?: string;
  phone?: string;
  owner: {
    id: string;
    name: string;
    email: string;
  };
  image?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ItemService {
  private baseUrl = 'http://localhost:5000'; // Server URL
  favoriteItems: Item[] = []; // initialization للفافوريت

  constructor(private http: HttpClient) {}

  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) };
  }

  // Get all items
  getAllItems(): Observable<Item[]> {
    return this.http.get<Item[]>(`${this.baseUrl}/items`, this.getAuthHeaders());
  }

  // Get my items
  getMyItems(): Observable<Item[]> {
    return this.http.get<Item[]>(`${this.baseUrl}/items/my`, this.getAuthHeaders());
  }

  // Add new item
  addItem(itemData: FormData): Observable<Item> {
    return this.http.post<Item>(`${this.baseUrl}/items`, itemData, this.getAuthHeaders());
  }

  // Update an item
  updateItem(id: string, itemData: FormData): Observable<Item> {
    return this.http.put<Item>(`${this.baseUrl}/items/${id}`, itemData, this.getAuthHeaders());
  }

  // Delete an item
  deleteItem(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/items/${id}`, this.getAuthHeaders());
  }

  // Favorites
  getFavoriteItems(): Item[] {
    return this.favoriteItems;
  }

  addToFavorites(item: Item) {
    if (!this.favoriteItems.some(i => i.id === item.id)) {
      this.favoriteItems.push(item);
    }
  }

  removeFromFavorites(id: string) {
    this.favoriteItems = this.favoriteItems.filter(i => i.id !== id);
  }

  // Get single item by id
  getItemById(id: string): Observable<Item> {
    return this.http.get<Item>(`${this.baseUrl}/items/${id}`, this.getAuthHeaders());
  }
}
