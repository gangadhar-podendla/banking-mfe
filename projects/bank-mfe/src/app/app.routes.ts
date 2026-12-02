import { Routes } from '@angular/router';
import { Dashboard } from './features/manage accounts/dashboard/dashboard';
import { AddAccount } from './features/manage accounts/add-account/add-account';

export const routes: Routes = [
    {
        path: '', component: Dashboard
    },
    {
        path :'add-account',component : AddAccount
    }
];
