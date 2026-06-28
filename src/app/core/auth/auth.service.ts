import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { catchError, map, of, shareReplay, tap } from 'rxjs';

export interface AuthUser {
  email: string;
  role: 'user' | 'admin';
  name?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'elsonny.auth';

  readonly user = signal<AuthUser | null>(null);
  readonly accessToken = signal<string | null>(null);
  readonly refreshToken = signal<string | null>(null);
  readonly redirectUrl = signal<string | null>(null);
  readonly isAuthenticated = computed(() => Boolean(this.user() && this.accessToken()));

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = window.localStorage.getItem(this.storageKey);
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as { tokens: AuthTokens; user: AuthUser };
          this.user.set(parsed.user);
          this.accessToken.set(parsed.tokens.accessToken);
          this.refreshToken.set(parsed.tokens.refreshToken);
        } catch {
          window.localStorage.removeItem(this.storageKey);
        }
      }
    }
  }

  setSession(tokens: AuthTokens, user: AuthUser): void {
    this.accessToken.set(tokens.accessToken);
    this.refreshToken.set(tokens.refreshToken);
    this.user.set(user);

    if (isPlatformBrowser(this.platformId)) {
      window.localStorage.setItem(this.storageKey, JSON.stringify({ tokens, user }));
    }
  }

  logout(): void {
    this.user.set(null);
    this.accessToken.set(null);
    this.refreshToken.set(null);
    this.redirectUrl.set(null);

    if (isPlatformBrowser(this.platformId)) {
      window.localStorage.removeItem(this.storageKey);
    }
  }

  refreshSession() {
    const token = this.refreshToken();

    if (!token) {
      this.logout();
      return of(null);
    }

    return this.http.post<AuthTokens>('/api/auth/refresh', { refreshToken: token }).pipe(
      tap((tokens) => this.setSession(tokens, this.user() ?? { email: 'guest@example.com', role: 'user' })),
      map((tokens) => tokens),
      catchError(() => {
        this.logout();
        return of(null);
      }),
      shareReplay(1),
    );
  }

  hasRole(role: 'user' | 'admin'): boolean {
    return this.user()?.role === role;
  }
}
