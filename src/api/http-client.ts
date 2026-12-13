import { HOST } from '../data/constants/constants';
import { processResponse } from '../util/process-response';

export interface RequestConfig {
  params?: Record<string, string | number>;
  headers?: Record<string, string>;
}
export interface HttpClient {
  get<T>(endpoint: string, config?: RequestConfig): Promise<T>;
  post<T>(endpoint: string, body?: unknown, config?: RequestConfig): Promise<T>;
  put<T>(endpoint: string, body?: unknown, config?: RequestConfig): Promise<T>;
  patch<T>(
    endpoint: string,
    body?: unknown,
    config?: RequestConfig
  ): Promise<T>;
  delete<T>(
    endpoint: string,
    body?: unknown,
    config?: RequestConfig
  ): Promise<T>;
}

export class FetchHttpClient implements HttpClient {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    method: string,
    endpoint: string,
    body?: unknown,
    config?: RequestConfig
  ): Promise<T> {
    const searchParams = new URLSearchParams();

    if (config?.params) {
      Object.entries(config.params).forEach(([key, value]) => {
        searchParams.append(key, String(value));
      });
    }

    const queryString = searchParams.toString();
    const url = `${this.baseUrl}${endpoint}${
      queryString ? `?${queryString}` : ''
    }`;

    const headers: Record<string, string> = { ...config?.headers };
    let serializedBody: BodyInit | undefined;

    if (body instanceof File || body instanceof Blob) {
      headers['Content-Type'] = body.type;
      serializedBody = body;
    } else if (body !== undefined) {
      headers['Content-Type'] = 'application/json';
      serializedBody = JSON.stringify(body);
    }

    const response = await fetch(url.toString(), {
      method,
      headers,
      body: serializedBody,
    });

    return processResponse<T>(response);
  }

  get<T>(endpoint: string, config?: RequestConfig) {
    return this.request<T>('GET', endpoint, undefined, config);
  }

  post<T>(endpoint: string, body?: unknown, config?: RequestConfig) {
    return this.request<T>('POST', endpoint, body, config);
  }

  put<T>(endpoint: string, body?: unknown, config?: RequestConfig) {
    return this.request<T>('PUT', endpoint, body, config);
  }

  patch<T>(endpoint: string, body?: unknown, config?: RequestConfig) {
    return this.request<T>('PATCH', endpoint, body, config);
  }

  delete<T>(endpoint: string, body?: unknown, config?: RequestConfig) {
    return this.request<T>('DELETE', endpoint, body, config);
  }
}

export const httpClient: HttpClient = new FetchHttpClient(HOST);
