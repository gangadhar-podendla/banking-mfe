import { Routes } from '@angular/router';
import { Dashboard } from './features/manage/dashboard/dashboard';
import { AddLoan } from './features/manage/add-loan/add-loan';

export const routes: Routes = [
    {
        path: '', component: Dashboard
    },
    {
        path :'add-loan',component : AddLoan
    } 
];
