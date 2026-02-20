import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter } from 'rxjs/operators';
import { RouteData } from '../../../app.routes';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit {
  pageType: 'list' | 'detail' | 'new' | 'edit' = 'list';
  buttonText = 'Neues Produkt';
  buttonRoute: string[] = ['/products', 'new'];

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  /**
   * Returns the router link as array for type-safe navigation
   * Array syntax provides automatic URL encoding and better readability
   */
  get routerLink(): string[] {
    return this.buttonRoute;
  }

  /**
   * Returns CSS class modifier based on current page type
   */
  get isPrimaryButton(): boolean {
    return this.pageType === 'list';
  }

  get isSecondaryButton(): boolean {
    return this.pageType !== 'list';
  }

  ngOnInit(): void {
    // Load initial route data
    this.updateHeaderFromRoute();

    // Update header on route changes
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateHeaderFromRoute();
      });
  }

  /**
   * Updates header configuration from active route data
   * No URL parsing needed - clean and type-safe approach
   */
  private updateHeaderFromRoute(): void {
    // Get the first child route (the actual page component route)
    let route = this.activatedRoute.firstChild;

    // Navigate to the deepest child route
    while (route?.firstChild) {
      route = route.firstChild;
    }

    // Extract route data
    const data = route?.snapshot.data as RouteData | undefined;

    if (data) {
      this.pageType = data.pageType;
      this.buttonText = data.headerButtonText;
      this.buttonRoute = data.headerButtonRoute;
    } else {
      // Fallback for routes without data
      this.pageType = 'list';
      this.buttonText = 'Neues Produkt';
      this.buttonRoute = ['/products', 'new'];
    }
  }
}
