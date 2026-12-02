import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

/**
 * Parent route for every insurance-mfe page. Holds the site nav so it renders both
 * when the MFE runs standalone and when the shell loads its routes.
 * Links are relative, so they resolve to "/add-x" standalone and "/<prefix>/add-x" in the shell.
 */
@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-insurance-mfe-layout',
  styleUrl: './layout.css',
  templateUrl: './layout.html',
})
export class Layout {
  protected readonly links = [
    { path: '.', label: 'Dashboard', exact: true },
    { path: 'policies', label: 'My Policies', exact: false },
    { path: 'add-insurance', label: 'Buy Insurance', exact: false },
    { path: 'claims', label: 'Claims', exact: false },
  ];
}
