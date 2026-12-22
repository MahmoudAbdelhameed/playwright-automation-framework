export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  is_location_offer?: boolean;
  is_rental?: boolean;
  category?: { id?: string; name?: string };
  brand?: { id?: string; name?: string };
  [key: string]: unknown;
}

export interface Paginated<T> {
  data: T[];
  total?: number;
  current_page?: number;
  [key: string]: unknown;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type?: string;
  expires_in?: number;
  [key: string]: unknown;
}
