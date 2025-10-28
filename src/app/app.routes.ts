import { Routes } from '@angular/router';
import { Layout } from './components/layouts/layout/layout';
import { Home } from './components/home/home';
import { HowToBuy } from './components/how-to-buy/how-to-buy';
export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: Home },
      { path: 'como-comprar', component: HowToBuy },
    ],
  },
  { path: '**', redirectTo: '' }
];