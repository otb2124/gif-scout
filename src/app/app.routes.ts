import { Routes } from '@angular/router';

export const routes: Routes = 
[
    { 
        path: '',
        title: 'Gif Scout',
        loadComponent: () => import('./features/pages/search-page/search-page').then(m => m.SearchPage), 
    }
];
