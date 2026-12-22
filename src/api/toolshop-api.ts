import type { APIRequestContext, APIResponse } from '@playwright/test';
import { env } from '../config/env';
import { endpoints } from './endpoints';
import type { LoginRequest, LoginResponse } from './types';

export class ToolshopApi {
  constructor(private readonly request: APIRequestContext) {}

  async getProducts(params?: Record<string, string | number>): Promise<APIResponse> {
    return this.request.get(`${env.apiUrl}${endpoints.products}`, { params });
  }

  async searchProducts(query: string): Promise<APIResponse> {
    return this.request.get(`${env.apiUrl}${endpoints.productSearch}`, {
      params: { q: query },
    });
  }

  async getCategories(): Promise<APIResponse> {
    return this.request.get(`${env.apiUrl}${endpoints.categories}`);
  }

  async login(payload: LoginRequest): Promise<APIResponse> {
    return this.request.post(`${env.apiUrl}${endpoints.login}`, { data: payload });
  }

  async loginAndGetToken(payload: LoginRequest): Promise<LoginResponse> {
    const response = await this.login(payload);
    if (!response.ok()) {
      throw new Error(`Login failed with HTTP ${response.status()}: ${await response.text()}`);
    }
    const body: unknown = await response.json();
    if (
      typeof body !== 'object' ||
      body === null ||
      !('access_token' in body) ||
      typeof body.access_token !== 'string'
    ) {
      throw new Error('Login response did not contain an access_token.');
    }
    return body as LoginResponse;
  }
}
