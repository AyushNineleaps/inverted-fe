import { AddEmployeeComponent } from './add-employee/add-employee.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { EmployeeListComponent } from './employee-list/employee-list.component';
import { EmployeeProfileComponent } from './employee-profile/employee-profile.component';
import { EmployeeComponent } from './employee/employee.component';

const routes: Routes = [
  {
    path: '',
    component: EmployeeComponent,
    data: { title: 'Employee' }
  },
  {
    path: 'add-employee',
    component: AddEmployeeComponent,
    data: { title: 'Add-Employee' }
  },
  {
    path: 'employee-list',
    component: EmployeeListComponent,
    data: { title: 'Employee List' }
  },
  {
    path: 'employee-profile',
    component: EmployeeProfileComponent,
    data: { title: 'Employee Porfile' }
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeeRoutingModule {}
