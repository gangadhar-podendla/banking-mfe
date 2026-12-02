import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Dashboard } from './features/manage accounts/dashboard/dashboard';
import { AddAccount } from './features/manage accounts/add-account/add-account';
import { Transactions } from './features/manage accounts/transactions/transactions';
import { FundTransfer } from './features/manage accounts/fund-transfer/fund-transfer';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: Dashboard },
      { path: 'add-account', component: AddAccount },
      { path: 'transactions', component: Transactions },
      { path: 'fund-transfer', component: FundTransfer },
    ],
  },
];
