import { Component, HostListener, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EMPTY, Subject, Subscription, catchError, debounceTime, switchMap, tap } from 'rxjs';
import { ApiService } from 'src/app/services/api.service';
import { UserService } from 'src/app/services/user.service';
import { Note } from 'src/app/interfaces/note';

type SaveState = 'saved' | 'saving' | 'unsaved' | 'error';

@Component({
  selector: 'app-note-detail',
  templateUrl: './note-detail.component.html',
  styleUrls: ['./note-detail.component.css']
})
export class NoteDetailComponent implements OnInit, OnDestroy {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private userService = inject(UserService);

  note: Note | null = null;
  name = '';
  content = '';
  saveState: SaveState = 'saved';
  currentUserId = this.userService.getUserId();

  shareOpen = false;
  inviteUsername = '';
  shareMessage = '';

  private id = Number(this.route.snapshot.paramMap.get('id'));
  private rev = 0;       // zählt jede Änderung
  private savedRev = 0;  // Stand, der sicher auf dem Server liegt
  private changes$ = new Subject<void>();
  private sub = new Subscription();

  get isOwner(): boolean {
    return this.note?.owner === this.currentUserId;
  }

  private get dirty(): boolean {
    return this.rev !== this.savedRev;
  }

  ngOnInit() {
    this.api.getNote(this.id).subscribe({
      next: note => {
        this.note = note;
        this.name = note.name;
        this.content = note.content;
      },
      // nicht gefunden oder kein Mitglied
      error: () => this.router.navigate(['/home'])
    });

    this.sub.add(
      this.changes$.pipe(
        debounceTime(800),
        tap(() => (this.saveState = 'saving')),
        switchMap(() => {
          const rev = this.rev;
          return this.api.updateNote(this.id, this.payload()).pipe(
            tap(() => {
              this.savedRev = rev;
              this.saveState = this.rev === rev ? 'saved' : 'unsaved';
            }),
            // Fehler hier abfangen, sonst bricht der ganze Autosave-Stream ab
            catchError(() => {
              this.saveState = 'error';
              return EMPTY;
            })
          );
        })
      ).subscribe()
    );
  }

  onChange() {
    this.rev++;
    this.saveState = 'unsaved';
    this.changes$.next();
  }

  back() {
    if (!this.dirty) {
      this.router.navigate(['/home']);
      return;
    }
    this.saveState = 'saving';
    this.api.updateNote(this.id, this.payload()).subscribe({
      next: () => {
        this.savedRev = this.rev;
        this.router.navigate(['/home']);
      },
      error: () => (this.saveState = 'error')
    });
  }

  share() {
    const username = this.inviteUsername.trim();
    if (!username) return;
    this.api.addUserToNote(this.id, username).subscribe({
      next: () => {
        this.shareMessage = `${username} was added`;
        this.inviteUsername = '';
      },
      error: () => (this.shareMessage = 'User not found')
    });
  }

  // Auffangnetz, falls die Seite per Browser-Zurück oder Geste verlassen wird
  ngOnDestroy() {
    this.sub.unsubscribe();
    if (this.dirty && this.note) {
      this.api.updateNote(this.id, this.payload()).subscribe({ error: () => {} });
    }
  }

  // Tab schließen oder neu laden mit ungespeicherten Änderungen
  @HostListener('window:beforeunload', ['$event'])
  warn(e: BeforeUnloadEvent) {
    if (this.dirty) e.preventDefault();
  }

  private payload() {
    return { name: this.name.trim() || 'Untitled', content: this.content };
  }
}