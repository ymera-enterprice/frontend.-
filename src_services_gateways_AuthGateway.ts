```typescript
import { apiAdapter } from '../adapters/enhanced_api_adapter';
import { storageService } from '../core/StorageService';

interface LoginCredentials {
  email: string;
  password: string;
}

interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

class AuthGateway {
  private tokenKey = 'auth_token';
  private refreshTokenKey = 'refresh_token';

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await apiAdapter.apiCallWithCache('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
      const data: AuthResponse = response.data;
      storageService.set(this.tokenKey, data.accessToken);
      storageService.set(this.refreshTokenKey, data.refreshToken);
      return data;
    } catch (error) {
      throw new Error('Login failed');
    }
  }

  logout(): void {
    storageService.remove(this.tokenKey);
    storageService.remove(this.refreshTokenKey);
    window.location.href = '/login';
  }

  isAuthenticated(): boolean {
    return !!storageService.get(this.tokenKey);
  }

  async refreshToken(): Promise<string | null> {
    const refreshToken = storageService.get(this.refreshTokenKey);
    if (!refreshToken) return null;

    try {
      const response = await apiAdapter.apiCallWithCache('/auth/refresh', {
        method: 'POST',
        body: JSON.stringify({ refreshToken }),
      });
      const newAccessToken = response.data.accessToken;
      storageService.set(this.tokenKey, newAccessToken);
      return newAccessToken;
    } catch (error) {
      this.logout();
      return null;
    }
  }
}

export const authGateway = new AuthGateway();
```