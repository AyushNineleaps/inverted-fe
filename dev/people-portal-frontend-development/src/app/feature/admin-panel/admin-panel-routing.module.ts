import { OrganisationConfigurationComponent } from './configurations/organisation-configuration/organisation-configuration.component';
import { AdminPanelComponent } from './admin-panel/admin-panel.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';


const routes: Routes = [
  {
    path: '',
    component: LoginComponent,
    data: { title: 'Login' }
  },
  {
    path: 'admin-panel',
    component: AdminPanelComponent,
    data: { title: 'Admin Panel' }
  },
  {
    path: 'organisation-configuration',
    component: OrganisationConfigurationComponent,
    data: { title: 'Organisation Configuration' }
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminPanelRoutingModule { }
