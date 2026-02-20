import { Component } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  path = '';
  btn_text = 'Neues Produkt';

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Prüfe beim Start
    this.checkUrl(this.router.url);

    // Prüfe bei jeder Route-Änderung
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.checkUrl(event.urlAfterRedirects);
      });
  }

  private checkUrl(url: string): void {
    // Prüft ob wir auf einer Detail-Seite (/products/1) oder New-Seite (/products/new) sind
    if (url.match(/\/products\/\d+/) || url.includes('/products/new')) {
      this.path = 'detail';
      this.btn_text = 'Zurück zur Liste';
    } else {
      this.path = '';
      this.btn_text = 'Neues Produkt';
    }
  }
}
