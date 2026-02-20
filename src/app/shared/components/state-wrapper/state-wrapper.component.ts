import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ViewState = 'loading' | 'error' | 'empty' | 'success';

/**
 * Reusable State Wrapper Component
 * Handles loading, error, empty, and success states
 * Reduces code duplication across components
 */
@Component({
  selector: 'app-state-wrapper',
  standalone: true,
  imports: [CommonModule],
  template: `
    @switch (state) {
      @case ('loading') {
        <div class="state-wrapper state-wrapper--loading">
          <div class="spinner"></div>
          <p>{{ loadingText }}</p>
        </div>
      }
      @case ('error') {
        <div class="state-wrapper state-wrapper--error">
          <strong>Fehler:</strong> {{ errorMessage }}
          @if (showRetry) {
            <button (click)="retry.emit()" class="btn btn--secondary">
              {{ retryText }}
            </button>
          }
        </div>
      }
      @case ('empty') {
        <div class="state-wrapper state-wrapper--empty">
          <p>{{ emptyText }}</p>
          <ng-content select="[empty-action]"></ng-content>
        </div>
      }
      @case ('success') {
        <ng-content></ng-content>
      }
    }
  `,
  styles: [`
    .state-wrapper {
      padding: 2rem;
      text-align: center;
    }

    .state-wrapper--loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }

    .spinner {
      width: 40px;
      height: 40px;
      border: 4px solid rgba(0, 0, 0, 0.1);
      border-left-color: #232323;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .state-wrapper--error {
      color: #d32f2f;
    }

    .state-wrapper--empty {
      color: #757575;
    }
  `]
})
export class StateWrapperComponent {
  @Input() state: ViewState = 'loading';
  @Input() loadingText = 'Lade Daten...';
  @Input() errorMessage = 'Ein Fehler ist aufgetreten';
  @Input() emptyText = 'Keine Daten gefunden';
  @Input() showRetry = true;
  @Input() retryText = 'Erneut versuchen';

  @Output() retry = new EventEmitter<void>();
}
