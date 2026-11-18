  import { Component } from '@angular/core';
  import { AuthService } from '../../services/auth.service';
  import { Router } from '@angular/router';
  import { ThemeService } from 'src/app/services/theme.service';
  import { HttpErrorResponse } from '@angular/common/http';

  @Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css'],
  })
  export class LoginComponent {

    username = '';
    password = '';
    error = '';
    loading = false;

    constructor(private auth: AuthService, private router: Router, protected themeService: ThemeService) {}

    login() {
    const username = this.username.trim();
    if (this.loading || !username || !this.password) return;

    this.loading = true;
    this.error = '';

    this.auth.login(username, this.password).subscribe({
      next: () => {
        this.password = '';
        this.router.navigate(['/lists']);
      },
      error: (e: HttpErrorResponse) => {
        this.password = '';
        this.loading = false;
        this.error = this.messageFor(e);
      },
    });
  }
  private messageFor(e: HttpErrorResponse): string {
    switch (e.status) {
      case 401: return 'Wrong username or password.';
      case 429: return 'Too many attempts. Please wait a minute.';
      case 0:   return 'Server not reachable.';
      default:  return 'Login failed. Please try again.';
    }
  }


  }