import { Injectable, computed, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { LoginCredentials, UserSession } from '../models/auth.model';

interface DemoAccount {
  username: string;
  password: string;
  displayName: string;
  role: string;
}

const DEMO_ACCOUNTS: readonly DemoAccount[] = [
  {
    username: 'admin',
    password: 'password123',
    displayName: 'Nadia Kusuma',
    role: 'HR Administrator',
  },
  {
    username: 'hr.ops',
    password: 'hrpassword',
    displayName: 'Budi Santoso',
    role: 'People Operations',
  },
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly sessionSignal = signal<UserSession | null>(this.readStoredSession());

  readonly currentUser = this.sessionSignal.asReadonly();
  readonly isAuthenticated = computed(() => this.sessionSignal() !== null);

  login(credentials: LoginCredentials): { ok: boolean; error?: string } {
    const username = credentials.username.trim().toLowerCase();
    const password = credentials.password;

    const matched = DEMO_ACCOUNTS.find(
      (account) => account.username === username && account.password === password
    );

    if (!matched) {
      return {
        ok: false,
        error: 'Invalid username or password. Check your credentials and try again.',
      };
    }

    const session: UserSession = {
      username: matched.username,
      displayName: matched.displayName,
      role: matched.role,
      loggedInAt: new Date().toISOString(),
    };

    this.sessionSignal.set(session);
    this.persistSession(session);
    return { ok: true };
  }

  logout(): void {
    this.sessionSignal.set(null);
    try {
      sessionStorage.removeItem(environment.storageKeys.authSession);
    } catch {
      // Ignore storage access failures in restricted environments.
    }
  }

  private readStoredSession(): UserSession | null {
    try {
      const raw = sessionStorage.getItem(environment.storageKeys.authSession);
      if (!raw) {
        return null;
      }
      return JSON.parse(raw) as UserSession;
    } catch {
      return null;
    }
  }

  private persistSession(session: UserSession): void {
    try {
      sessionStorage.setItem(environment.storageKeys.authSession, JSON.stringify(session));
    } catch {
      // Ignore storage access failures in restricted environments.
    }
  }
}
