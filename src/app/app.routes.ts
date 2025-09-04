// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { LoginComponent } from './components/login/login';
import { SignupComponent } from './components/signup/signup';
import { DashboardComponent } from './components/dashboard/dashboard';
import { ItemListComponent } from './components/item-list/item-list';
import { AddItemComponent } from './components/add-item/add-item';
import { MyItemsComponent } from './components/my-items/my-items';
import { AuthGuard } from './guards/auth-guard';
import { ItemDetailsComponent } from './components/item-details/item-details';
import { ContactUsComponent } from './components/contact-us/contact-us';
import { AboutUsComponent } from './components/about-us/about-us';
import { FavoritesComponent } from './components/favorites/favorites';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'dashboard/items', component: ItemListComponent, canActivate: [AuthGuard] },
  { path: 'dashboard/add-item', component: AddItemComponent, canActivate: [AuthGuard] },
  { path: 'dashboard/my-items', component: MyItemsComponent, canActivate: [AuthGuard] },
    { path: 'contact-us', component: ContactUsComponent },
  { path: 'about-us', component: AboutUsComponent },
  { path: 'favorites', component: FavoritesComponent },

  { path: 'dashboard/items/:id', component: ItemDetailsComponent, canActivate: [AuthGuard] } 
];
