import { Component, ElementRef, HostListener } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { ThemeService } from 'src/app/services/theme.service';

@Component({
  selector: 'app-user-menu',
  templateUrl: './user-menu.component.html',
  styleUrls: ['./user-menu.component.css']
})
export class UserMenuComponent {
  open = false;

  constructor(
    private auth: AuthService,
    private host: ElementRef<HTMLElement>,
    protected themeService: ThemeService
  ) {}

  toggle() {
    this.open = !this.open;
  }

  logout() {
    this.open = false;
    this.auth.logout();
  }

  // Click close menu outside of the menu
  @HostListener('document:pointerdown', ['$event'])
  onOutsideClick(e: Event) {
    if (this.open && !this.host.nativeElement.contains(e.target as Node)) {
      this.open = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.open = false;
  }
}