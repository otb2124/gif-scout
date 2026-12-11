import { Routes } from '@angular/router';
import { SearchPage } from './features/pages/search-page/search-page';
import { GifDetailsPage } from './features/pages/gif-details-page/gif-details-page';

export const routes: Routes = [
  { path: '', component: SearchPage },
  { path: 'gif/:id', component: GifDetailsPage },
  { path: '**', redirectTo: '' },
];
