import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ApiService } from 'src/app/services/api.service';
import { OverviewEntry } from 'src/app/interfaces/overviewentry';

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css']
})
export class OverviewComponent implements OnInit {
  entries: OverviewEntry[] = [];
  createType: 'list' | 'note' = 'list';
  newName = '';
  editingKey: string | null = null;
  editName = '';

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    forkJoin({ lists: this.api.getLists(), notes: this.api.getNotes() })
      .subscribe(({ lists, notes }) => {
        const all: OverviewEntry[] = [
          ...lists.map(data => ({ type: 'list' as const, data })),
          ...notes.map(data => ({ type: 'note' as const, data })),
        ];
        this.entries = all.sort(
          (a, b) => new Date(b.data.updated_at).getTime() - new Date(a.data.updated_at).getTime()
        );
      });
  }

  create() {
    const name = this.newName.trim();
    if (!name) return;
    if (this.createType === 'list') {
      this.api.createList(name).subscribe(() => {
        this.newName = '';
        this.loadAll();
      });
    } else {
      this.api.createNote(name).subscribe(note => this.router.navigate(['/notes', note.id]));
    }
  }

  open(e: OverviewEntry) {
    this.router.navigate([e.type === 'list' ? '/lists' : '/notes', e.data.id]);
  }

  startEdit(e: OverviewEntry) {
    this.editingKey = this.key(e);
    this.editName = e.data.name;
  }

  saveEdit(e: OverviewEntry) {
    const name = this.editName.trim();
    if (!name) return;
    const done = () => {
      e.data.name = name;
      this.editingKey = null;
    };
    if (e.type === 'list') this.api.updateList(e.data.id, name).subscribe(done);
    else this.api.updateNote(e.data.id, { name }).subscribe(done);
  }

  cancelEdit() {
    this.editingKey = null;
  }

  remove(e: OverviewEntry) {
    if (!confirm(`Really delete "${e.data.name}"?`)) return;
    const observer = {
      next: () => (this.entries = this.entries.filter(x => x !== e)),
      error: () => alert('Only the owner can delete this.'),
    };
    if (e.type === 'list') this.api.deleteList(e.data.id).subscribe(observer);
    else this.api.deleteNote(e.data.id).subscribe(observer);
  }

  meta(e: OverviewEntry): string {
    if (e.type === 'list') {
      const total = e.data.items.length;
      const done = e.data.items.filter(i => i.completed).length;
      return total ? `${done}/${total} done` : 'No items yet';
    }
    return e.data.content.trim().split('\n')[0].slice(0, 60) || 'Empty note';
  }

  key(e: OverviewEntry): string {
    return `${e.type}-${e.data.id}`;
  }

  trackKey = (_: number, e: OverviewEntry) => this.key(e);
}