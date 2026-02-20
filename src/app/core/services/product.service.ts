import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';
import { SupabaseService } from './supabase.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  // Signals for state management
  private productsSignal = signal<Product[]>([]);
  private loadingSignal = signal<boolean>(false);
  private errorSignal = signal<string | null>(null);

  // Public readonly signals
  public products = this.productsSignal.asReadonly();
  public loading = this.loadingSignal.asReadonly();
  public error = this.errorSignal.asReadonly();

  // Computed signals
  public productsCount = computed(() => this.productsSignal().length);

  constructor(private supabase: SupabaseService) {
    this.loadProducts();
  }

  async loadProducts(): Promise<void> {
    try {
      this.loadingSignal.set(true);
      this.errorSignal.set(null);
      const data = await this.supabase.getProducts();
      this.productsSignal.set(data || []);
    } catch (error: any) {
      this.errorSignal.set(error.message || 'Fehler beim Laden der Produkte');
      console.error('Error loading products:', error);
    } finally {
      this.loadingSignal.set(false);
    }
  }

  getProductById(id: number): Product | undefined {
    return this.productsSignal().find(p => p.id === id);
  }

  async addProduct(product: Product): Promise<void> {
    try {
      this.loadingSignal.set(true);
      this.errorSignal.set(null);
      await this.supabase.addProduct(product);
      // Reload all products to ensure data consistency
      await this.loadProducts();
    } catch (error: any) {
      this.errorSignal.set(error.message || 'Fehler beim Hinzuf\u00fcgen des Produkts');
      throw error;
    } finally {
      this.loadingSignal.set(false);
    }
  }

  async updateProduct(id: number, product: Product): Promise<void> {
    try {
      this.loadingSignal.set(true);
      this.errorSignal.set(null);
      await this.supabase.updateProduct(id, product);
      // Reload all products to ensure data consistency
      await this.loadProducts();
    } catch (error: any) {
      this.errorSignal.set(error.message || 'Fehler beim Aktualisieren des Produkts');
      throw error;
    } finally {
      this.loadingSignal.set(false);
    }
  }

  async deleteProduct(id: number): Promise<void> {
    try {
      this.loadingSignal.set(true);
      this.errorSignal.set(null);
      await this.supabase.deleteProduct(id);
      this.productsSignal.update(products => products.filter(p => p.id !== id));
    } catch (error: any) {
      this.errorSignal.set(error.message || 'Fehler beim L\u00f6schen des Produkts');
      throw error;
    } finally {
      this.loadingSignal.set(false);
    }
  }
}
