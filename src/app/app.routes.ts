import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { AddEditComponent } from './add-edit/add-edit';

export const routes: Routes = [
  { path: '', component: DashboardComponent },

  { path: 'add', component: AddEditComponent },
  { path: 'edit/:id', component: AddEditComponent },

  { path: 'reports', component: DashboardComponent },  // ✅ Reports

  { path: '**', redirectTo: '' }   // ✅ fallback
];
