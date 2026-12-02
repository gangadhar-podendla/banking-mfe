import { Routes } from '@angular/router';
import { Dashboard } from './features/manage/dashboard/dashboard';
import { AddInsurance } from './features/manage/add-insurance/add-insurance';

export const routes: Routes = [    
    {
        path: '', component: Dashboard
    },
    {
        path :'add-insurance',component : AddInsurance
    }
];
