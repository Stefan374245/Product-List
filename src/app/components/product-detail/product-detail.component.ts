import { Component, OnInit, signal, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Product, ProductService } from '../../core';
import { SupabaseService } from '../../core/services/supabase.service';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  product = signal<Product | null>(null);
  loading = signal<boolean>(false);
  productId: number | null = null;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private supabase = inject(SupabaseService);

  constructor() {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id !== null) {
      this.productId = +id;
      this.loadProduct();
    }
  }

  private async loadProduct(): Promise<void> {
    if (this.productId !== null) {
      try {
        this.loading.set(true);
        // Load directly from Supabase to ensure fresh data
        const productData = await this.supabase.getProductById(this.productId);
        this.product.set(productData);
      } catch (error) {
        console.error('Error loading product:', error);
        this.product.set(null);
      } finally {
        this.loading.set(false);
      }
    }
  }

  editProduct(): void {
    if (this.productId !== null) {
      this.router.navigate(['/products', this.productId, 'edit']);
    }
  }

  async deleteProduct(): Promise<void> {
    if (this.productId !== null && confirm('M\u00f6chten Sie dieses Produkt wirklich l\u00f6schen?')) {
      try {
        this.loading.set(true);
        await this.productService.deleteProduct(this.productId);
        this.router.navigate(['/products']);
      } catch (error) {
        alert('Fehler beim L\u00f6schen des Produkts');
        console.error('Delete error:', error);
      } finally {
        this.loading.set(false);
      }
    }
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
