import { Routes } from '@angular/router';
import { MainLayoutComponent } from './shared/layout/main-layout/main-layout.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { NotFoundComponent } from './components/not-found/not-found.component';

/**
 * Route data interface for header configuration
 */
export interface RouteData {
  pageType: 'list' | 'detail' | 'new' | 'edit';
  headerButtonText: string;
  headerButtonRoute: string[];
}

/**
 * Application Routes with MainLayout Wrapper
 * All routes are wrapped in MainLayoutComponent for consistent header/footer
 */
export const routes: Routes = [
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { 
        path: 'products', 
        component: ProductListComponent,
        data: { 
          pageType: 'list',
          headerButtonText: 'Neues Produkt',
          headerButtonRoute: ['/products', 'new']
        } as RouteData
      },
      { 
        path: 'products/new', 
        component: ProductFormComponent,
        data: { 
          pageType: 'new',
          headerButtonText: 'Zurück zur Liste',
          headerButtonRoute: ['/products']
        } as RouteData
      },
      { 
        path: 'products/:id/edit', 
        component: ProductFormComponent,
        data: { 
          pageType: 'edit',
          headerButtonText: 'Zurück zur Liste',
          headerButtonRoute: ['/products']
        } as RouteData
      },
      { 
        path: 'products/:id', 
        component: ProductDetailComponent,
        data: { 
          pageType: 'detail',
          headerButtonText: 'Zurück zur Liste',
          headerButtonRoute: ['/products']
        } as RouteData
      },
      // Wildcard route - must be LAST in children array
      // Catches all undefined routes within the layout
      {
        path: '**',
        component: NotFoundComponent
      }
    ]
  }
];
