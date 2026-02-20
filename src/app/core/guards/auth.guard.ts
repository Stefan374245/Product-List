import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';

/**
 * Auth Guard - Protects routes that require authentication
 * Redirects to login if user is not authenticated
 *
 * Usage in routes:
 * { path: 'products/new', component: ProductFormComponent, canActivate: [authGuard] }
 */
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // TODO: Replace with actual auth service
  const isAuthenticated = checkAuthStatus();

  if (!isAuthenticated) {
    console.warn('Access denied - redirecting to login');
    // Preserve the attempted URL for redirect after login
    return router.createUrlTree(['/login'], {
      queryParams: { returnUrl: state.url }
    });
  }

  return true;
};

/**
 * Admin Guard - Protects admin-only routes
 */
export const adminGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // TODO: Replace with actual role check
  const isAdmin = checkAdminStatus();

  if (!isAdmin) {
    console.warn('Admin access required - redirecting to products');
    return router.createUrlTree(['/products']);
  }

  return true;
};

// TODO: Implement actual auth logic
function checkAuthStatus(): boolean {
  // Example: Check localStorage, session, or auth service
  return localStorage.getItem('isAuthenticated') === 'true';
}

function checkAdminStatus(): boolean {
  // Example: Check user role
  return localStorage.getItem('userRole') === 'admin';
}
