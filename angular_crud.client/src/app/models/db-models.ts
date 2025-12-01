
export interface Details {
  id?: number;
  name?: string;
  productId?: number;
}

export interface Product {
  id?: number;
  name: string;
  price: number;
  delivery?: string;
  isAvailable: boolean;
  details: Details[]; }
