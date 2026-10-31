import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { ThemeService } from 'src/app/services/theme.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {

  username = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router, private api: ApiService, protected themeService: ThemeService) {}

  login() {
    this.api.login(this.username, this.password).subscribe({
      next: (res: any) => {
        this.auth.login(res.access, res.refresh);
        this.router.navigate(['/lists']);
      },
      error: () => {
        this.error = 'Login failed. Please try again.';
      }
    });
  }


}