import { EmployeeRoutingModule } from "./employee-routing.module";
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AddEmployeeComponent } from "./add-employee/add-employee.component";
import { SharedModule } from "../../shared/shared.module";
import { EmployeeReviewComponent } from "src/app/shared/components/dialog-box/employee-review/employee-review.component";
import { EmployeeListComponent } from "./employee-list/employee-list.component";
import { EmployeeProfileComponent } from './employee-profile/employee-profile.component';
import { EmployeeComponent } from './employee/employee.component';

@NgModule({
  declarations: [
    AddEmployeeComponent,
    EmployeeReviewComponent,
    EmployeeListComponent,
    EmployeeProfileComponent,
    EmployeeComponent
  ],
  imports: [
    CommonModule,
    EmployeeRoutingModule,
    SharedModule
  ],
  exports: [
    EmployeeRoutingModule,
    AddEmployeeComponent,
    EmployeeReviewComponent,
    EmployeeProfileComponent
  ],
  entryComponents: [EmployeeReviewComponent]
})
export class EmployeeModule { }
