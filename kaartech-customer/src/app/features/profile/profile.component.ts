import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';

@Component({ selector: 'app-profile', standalone: true, imports: [CommonModule], templateUrl: './profile.component.html', styleUrls: ['./profile.component.scss'] })
export class ProfileComponent implements OnInit {
  kunnr = ''; profile: any = null; loading = false; error = ''; initials = 'C';
  constructor(private api: ApiService, private auth: AuthService) {}
  ngOnInit(): void { this.kunnr = this.auth.getKunnr(); this.load(); }
  load(): void {
    this.loading = true; this.error = '';
    this.api.getProfile(this.kunnr).subscribe({
      next: p => { this.profile = p; this.initials = p.name?.split(' ').map((w:string)=>w[0]).join('').substring(0,2).toUpperCase() || 'C'; this.loading = false; },
      error: e => { this.error = e?.error?.message || 'Failed to load profile.'; this.loading = false; }
    });
  }
}
