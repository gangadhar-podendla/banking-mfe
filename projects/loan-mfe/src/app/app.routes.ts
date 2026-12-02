import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Dashboard } from './features/manage/dashboard/dashboard';
import { MyLoans } from './features/manage/my-loans/my-loans';
import { AddLoan } from './features/manage/add-loan/add-loan';
import { EmiCalculator } from './features/manage/emi-calculator/emi-calculator';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: Dashboard },
      { path: 'my-loans', component: MyLoans },
      { path: 'add-loan', component: AddLoan },
      { path: 'emi-calculator', component: EmiCalculator },
    ],
  },
];
