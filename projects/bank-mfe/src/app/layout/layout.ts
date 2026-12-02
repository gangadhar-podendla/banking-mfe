import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

/**
 * Parent route for every bank-mfe page. Holds the site nav so it renders both
 * when the MFE runs standalone and when the shell loads its routes.
 * Links are relative, so they resolve to "/add-x" standalone and "/<prefix>/add-x" in the shell.
 */
@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-bank-mfe-layout',
  styleUrl: './layout.css',
  templateUrl: './layout.html',
})
export class Layout {
  protected readonly links = [
    { path: '.', label: 'Dashboard', exact: true },
    { path: 'add-account', label: 'Open Account', exact: false },
    { path: 'transactions', label: 'Transactions', exact: false },
    { path: 'fund-transfer', label: 'Fund Transfer', exact: false },
  ];
}
