import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { Location } from '@angular/common';

/**
 * 404 Not Found Component
 * Displayed when user navigates to a non-existent route
 */
@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss'
})
export class NotFoundComponent {
  private location = inject(Location);

  /**
   * Navigate back to the previous page in browser history
   */
  goBack(): void {
    this.location.back();
  }
}
