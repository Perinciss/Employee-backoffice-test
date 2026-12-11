export interface LoginCredentials {
  username: string;
  password: string;
}

export interface UserSession {
  username: string;
  displayName: string;
  role: string;
  loggedInAt: string;
}
