import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Dashboard } from './features/manage/dashboard/dashboard';
import { Policies } from './features/manage/policies/policies';
import { AddInsurance } from './features/manage/add-insurance/add-insurance';
import { Claims } from './features/manage/claims/claims';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: Dashboard },
      { path: 'policies', component: Policies },
      { path: 'add-insurance', component: AddInsurance },
      { path: 'claims', component: Claims },
    ],
  },
];
