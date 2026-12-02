import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';
import { Home } from './features/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'loan',
    loadChildren: () => loadRemoteModule('loan-mfe', './Routes').then((m) => m.routes),
  },
  {
    path: 'insurance',
    loadChildren: () => loadRemoteModule('insurance-mfe', './Routes').then((m) => m.routes),
  },
  {
    path: 'bank',
    loadChildren: () => loadRemoteModule('bank-mfe', './Routes').then((m) => m.routes),
  },
  { path: '**', redirectTo: '' },
];
