```typescript
interface APIConfig {
  baseURL: string;
  timeout: number;
  headers: Record<string, string>;
}

interface RequestOptions {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: any;
  cache?: boolean;
}

class EnhancedAPIAdapter {
  private config: APIConfig;
  private cache = new Map<string, any>();

  constructor(config: APIConfig) {
    this.config = config;
  }

  async apiCallWithCache(endpoint: string, options: RequestOptions = { method: 'GET', cache: true }): Promise<any> {
    const url = `${this.config.baseURL}${endpoint}`;
    const cacheKey = `${options.method}:${url}:${JSON.stringify(options.body)}`;

    if (options.cache && this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      const response = await fetch(url, {
        method: options.method,
        headers: {
          ...this.config.headers,
          Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
        },
        body: options.body ? JSON.stringify(options.body) : undefined,
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      if (options.cache) {
        this.cache.set(cacheKey, data);
      }
      return data;
    } catch (error) {
      throw error;
    }
  }
}

export { EnhancedAPIAdapter };
```