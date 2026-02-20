export interface Product {
  id?: number;
  name: string;
  description: string;
  specs: string;
  stock: number;
  price: number;
  created_at?: string;
  updated_at?: string;
}
