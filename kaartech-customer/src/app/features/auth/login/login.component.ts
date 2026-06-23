import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({ selector: 'app-login', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './login.component.html', styleUrls: ['./login.component.scss'] })
export class LoginComponent {
  kunnr = ''; password = ''; showPwd = false; loading = false; errorMsg = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin(): void {
  if (!this.kunnr || !this.password) return;

  this.loading = true;
  this.errorMsg = '';

  const formattedKunnr = this.kunnr.replace(/^0+/, '').padStart(10, '0');

  this.auth.login(formattedKunnr, this.password).subscribe({
    next: r => {
      this.loading = false;
      if (r.status === 'S') this.router.navigate(['/dashboard']);
      else this.errorMsg = r.message || 'Invalid credentials.';
    },
    error: e => {
      this.loading = false;
      this.errorMsg = e?.error?.message || 'Connection failed. Please check your network.';
    }
  });
}
}
