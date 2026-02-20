import { Component, effect, inject, computed } from '@angular/core';
import { Router } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from '../../core';
import { StateWrapperComponent } from '../../shared/components/state-wrapper/state-wrapper.component';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, StateWrapperComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent {
  private router = inject(Router);
  private productService = inject(ProductService);

  // Access signals from service
  products = this.productService.products;
  loading = this.productService.loading;
  error = this.productService.error;

  // Computed view state für @switch
  viewState = computed(() => {
    if (this.loading()) return 'loading';
    if (this.error()) return 'error';
    if (this.products().length === 0) return 'empty';
    return 'success';
  });

  constructor() {
    // Optional: Effect for side effects based on signal changes
    effect(() => {
      const error = this.error();
      if (error) {
        console.error('Product list error:', error);
      }
    });
  }

  viewProductDetails(id: number | undefined): void {
    if (id !== undefined) {
      this.router.navigate(['/products', id]);
    }
  }

  async refreshProducts(): Promise<void> {
    await this.productService.loadProducts();
  }
}
