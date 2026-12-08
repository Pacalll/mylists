import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { UserService } from 'src/app/services/user.service';
import { ShoppingList } from 'src/app/interfaces/shoppinglist';
import { Item } from 'src/app/interfaces/item';

@Component({
  selector: 'app-list-detail',
  templateUrl: './list-detail.component.html',
  styleUrls: ['./list-detail.component.css']
})
export class ListDetailComponent implements OnInit {
  list: ShoppingList | null = null;
  items: Item[] = [];
  currentUserId: number | null = this.userService.getUserId();
  newItemName = '';
  editingItemId: number | null = null;
  editItemName = '';
  inviteUsername = '';
  showCompleted = true;

  private id = 0;

  constructor(
    private api: ApiService,
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.load();
  }

  get completedCount(): number {
    return this.items.filter(item => item.completed).length;
  }

  private load() {
    this.api.getList(this.id).subscribe({
      next: list => {
        this.list = list;
        this.items = this.sortItems(list.items);
      },
      // nicht gefunden oder kein Mitglied → zurück zur Übersicht
      error: () => this.router.navigate(['/home'])
    });
  }

  addItem() {
    if (!this.list || !this.newItemName.trim()) return;
    this.api.createItem(this.newItemName, this.list.id).subscribe(() => {
      this.newItemName = '';
      this.load();
    });
  }

  startItemEdit(item: Item) {
    this.editingItemId = item.id;
    this.editItemName = item.name;
  }

  saveItemEdit(item: Item) {
    if (!this.editItemName.trim()) return;
    this.api.updateItem(item.id, this.editItemName).subscribe(() => {
      item.name = this.editItemName;
      this.editingItemId = null;
      this.editItemName = '';
    });
  }

  cancelItemEdit() {
    this.editingItemId = null;
    this.editItemName = '';
  }

  toggleItem(item: Item) {
    this.api.toggleItem(item).subscribe(() => {
      item.completed = !item.completed;
      this.items = this.sortItems(this.items);
    });
  }

  deleteItem(id: number) {
    this.api.deleteItem(id).subscribe(() => this.load());
  }

  addUser() {
    if (!this.list || !this.inviteUsername) return;
    this.api.addUserToList(this.list.id, this.inviteUsername).subscribe({
      next: () => {
        alert(`${this.inviteUsername} was added!`);
        this.inviteUsername = '';
      },
      error: () => alert('User not found')
    });
  }

  private sortItems(items: Item[]): Item[] {
    return [...items].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
    });
  }
}