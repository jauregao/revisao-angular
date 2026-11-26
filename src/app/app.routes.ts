import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NewCard } from './pages/new-card/new-card';
import { CardDetails } from './pages/card-details/card-details';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'novo', component: NewCard },
  { path: 'card/:id', component: CardDetails },
];
