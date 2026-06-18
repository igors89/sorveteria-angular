import { Routes } from '@angular/router';
import { HomeComponent } from './componentes/home/home.component';
import { SaboresComponent } from './componentes/sabores/sabores.component';

export const routes: Routes = [
  {
    path:"",
    redirectTo: "home",
    pathMatch: 'full'
  },
  {
    path:"home",
    component: HomeComponent
  },
  {
    path:"sabores",
    component: SaboresComponent
  },
];
