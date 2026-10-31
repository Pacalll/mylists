import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  isDark = false;

  constructor() {
    this.apply(localStorage.getItem('theme') === 'dark');
  }

  toggleTheme() {
    this.apply(!this.isDark);
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
  }

  private apply(dark: boolean) {
    this.isDark = dark;
    document.body.classList.toggle('dark', dark);
    document.body.classList.toggle('light', !dark);
  }
}
