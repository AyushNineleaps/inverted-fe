import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'admin-panel',
    pathMatch: 'full'
  },
  {
    path: 'admin-panel',
    loadChildren: () =>
      import('./feature/admin-panel/admin-panel.module').then(
        m => m.AdminPanelModule
      ),
    canActivate: []
  },
  {
    path: 'employee',
    loadChildren: () => import('./feature/employee/employee.module').then(m => m.EmployeeModule),
    canActivate: []
  },
  {
    path: 'employee',
    loadChildren: () => import('./feature/employee/employee.module').then(m => m.EmployeeModule),
    canActivate: []
  },
  { path: '**', component: PageNotFoundComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
