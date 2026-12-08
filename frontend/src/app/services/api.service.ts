import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TokenResponse } from '../interfaces/token-response';
import { ShoppingList} from '../interfaces/shoppinglist';
import { Item } from '../interfaces/item';
import { Note } from '../interfaces/note';


@Injectable({ providedIn: 'root' })
export class ApiService {

  private baseUrl = '/api';

  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    return this.http.post<TokenResponse>(`${this.baseUrl}/token/`, { username, password });
  }
  refreshToken(refresh: string | null) {
    return this.http.post<TokenResponse>(`${this.baseUrl}/token/refresh/`, { refresh });
  }

  getLists() {
    return this.http.get<ShoppingList[]>(`${this.baseUrl}/lists/`);
  }

  getList(id: number) {
    return this.http.get<ShoppingList>(`${this.baseUrl}/lists/${id}/`);
  }

  createList(name: string) {
    return this.http.post(`${this.baseUrl}/lists/`, { name });
  }

  getItems() {
    return this.http.get<Item[]>(`${this.baseUrl}/items/`);
  }

  deleteList(id: number) {
    return this.http.delete(`${this.baseUrl}/lists/${id}/`);
  }

  createItem(name: string, listId: number) {
    return this.http.post(`${this.baseUrl}/items/`, { name, shopping_list: listId });
  }

  toggleItem(item: any) {
    return this.http.patch(`${this.baseUrl}/items/${item.id}/`, { completed: !item.completed });
  }

  deleteItem(id: number) {
    return this.http.delete(`${this.baseUrl}/items/${id}/`);
  }
  updateList(listId: number, name: string) {
    return this.http.patch(`${this.baseUrl}/lists/${listId}/`, { name });
  }
  updateItem(itemId: number, name: string) {
    return this.http.patch(`${this.baseUrl}/items/${itemId}/`, { name });
  }
  addUserToList(listId: number, username: string) {
    return this.http.post(`${this.baseUrl}/lists/${listId}/add_user/`, { username });
  }
  getNotes(){
    return this.http.get<Note[]>(`${this.baseUrl}/notes/`);
  }
  getNote(id: number) {
    return this.http.get<Note>(`${this.baseUrl}/notes/${id}/`);
  }
  createNote(name: string, content: string = '') {
    return this.http.post<Note>(`${this.baseUrl}/notes/`, { name, content });
  }
  updateNote(id: number, changes: Partial<Pick<Note, 'name' | 'content'>>) {
    return this.http.patch<Note>(`${this.baseUrl}/notes/${id}/`, changes);
  }
  deleteNote(id: number) {
    return this.http.delete(`${this.baseUrl}/notes/${id}/`);
  }
  addUserToNote(noteId: number, username: string) {
    return this.http.post(`${this.baseUrl}/notes/${noteId}/add_user/`, { username });
  }

}
