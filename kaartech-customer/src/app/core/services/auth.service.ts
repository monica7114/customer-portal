import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private KEY = 'kt_cust';
  isAuth$ = new BehaviorSubject<boolean>(this.isLoggedIn());

  constructor(private http: HttpClient, private router: Router) {}

  login(kunnr: string, password: string): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/auth/login`, { kunnr, password }).pipe(
      tap(r => { if (r.status === 'S') { sessionStorage.setItem(this.KEY, kunnr); this.isAuth$.next(true); } })
    );
  }

  logout(): void { sessionStorage.removeItem(this.KEY); this.isAuth$.next(false); this.router.navigate(['/login']); }
  isLoggedIn(): boolean { return !!sessionStorage.getItem(this.KEY); }
  getKunnr(): string { return sessionStorage.getItem(this.KEY) || ''; }
}
