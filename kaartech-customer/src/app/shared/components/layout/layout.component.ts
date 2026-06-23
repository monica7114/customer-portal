import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { ApiService } from '../../../core/services/api.service';

@Component({ selector: 'app-layout', standalone: true, imports: [CommonModule, RouterModule], templateUrl: './layout.component.html', styleUrls: ['./layout.component.scss'] })
export class LayoutComponent implements OnInit {
  collapsed = false;
  kunnr = '';
  initial = 'C';
  today = '';
  currentUrl = '';
  customerName = '';   // ← NEW

  constructor(
    private auth: AuthService,
    private router: Router,
    private api: ApiService   // ← NEW
  ) {}

  ngOnInit(): void {
    this.kunnr = this.auth.getKunnr();
    this.initial = this.kunnr.charAt(0).toUpperCase() || 'C';
    this.today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: any) => { this.currentUrl = e.urlAfterRedirects; });
    this.currentUrl = this.router.url;

    // Load customer name
    this.api.getProfile(this.kunnr).subscribe({
      next: p => {
        if (p.name) {
          this.customerName = p.name;
          this.initial = p.name.charAt(0).toUpperCase();
        }
      },
      error: () => {}
    });
  }

  logout(): void { this.auth.logout(); }
  isTab(tab: string): boolean { return this.currentUrl.includes(`tab=${tab}`); }
  isFinTab(tab: string): boolean { return this.currentUrl.includes('/financial') && this.currentUrl.includes(`tab=${tab}`); }
}