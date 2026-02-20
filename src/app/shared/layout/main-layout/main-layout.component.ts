import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';

/**
 * Main Layout Wrapper Component
 * Wraps all pages with consistent header and footer
 * Uses <router-outlet> for dynamic page content
 */
@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <div class="app-wrapper">
      <app-header />

      <main class="main-content">
        <router-outlet />
      </main>

      <app-footer />
    </div>
  `,
  styles: [`
    .app-wrapper {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .main-content {
      flex: 1;
      padding: 2rem 0;
    }
  `]
})
export class MainLayoutComponent {}
