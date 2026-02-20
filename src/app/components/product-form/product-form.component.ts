import { Component, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService, Product } from '../../core';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent implements OnInit {
  productForm!: FormGroup;
  isEditMode = signal(false);
  productId = signal<number | null>(null);
  errorMessage = signal('');
  loading = signal(false);

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'new') {
      this.isEditMode.set(true);
      this.productId.set(+id);
      this.loadProduct(+id);
    }
  }

  private initForm(): void {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      specs: ['', Validators.required],
      stock: [0, [Validators.required, Validators.min(0)]],
      price: [0, [Validators.required, Validators.min(0.01)]]
    });
  }

  private loadProduct(id: number): void {
    const product = this.productService.getProductById(id);
    if (product) {
      this.productForm.patchValue(product);
    } else {
      this.errorMessage.set('Produkt nicht gefunden');
    }
  }

  async onSubmit(): Promise<void> {
    if (this.productForm.valid) {
      try {
        this.loading.set(true);
        this.errorMessage.set('');
        const product: Product = this.productForm.value;

        if (this.isEditMode() && this.productId() !== null) {
          await this.productService.updateProduct(this.productId()!, product);
        } else {
          await this.productService.addProduct(product);
        }

        this.router.navigate(['/products']);
      } catch (error: any) {
        this.errorMessage.set(error.message || 'Fehler beim Speichern des Produkts');
        console.error('Form submit error:', error);
      } finally {
        this.loading.set(false);
      }
    } else {
      this.errorMessage.set('Bitte fülle alle Pflichtfelder korrekt aus.');
      this.markFormGroupTouched(this.productForm);
    }
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  get name() { return this.productForm.get('name'); }
  get description() { return this.productForm.get('description'); }
  get specs() { return this.productForm.get('specs'); }
  get stock() { return this.productForm.get('stock'); }
  get price() { return this.productForm.get('price'); }
}
