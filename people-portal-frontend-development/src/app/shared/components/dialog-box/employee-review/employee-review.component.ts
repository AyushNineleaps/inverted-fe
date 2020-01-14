import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { Employee } from 'src/app/feature/employee/add-employee/employee.model';

@Component({
    selector: 'app-employee-review',
    templateUrl: './employee-review.component.html',
    styleUrls: ['./employee-review.component.scss']
  })
  export class EmployeeReviewComponent implements OnInit {
    
    constructor(
        public dialogRef: MatDialogRef<EmployeeReviewComponent>,
        @Inject(MAT_DIALOG_DATA) public data: Employee) {
          
        }
    
      onNoClick(): void {
        this.dialogRef.close();
      }

      
    ngOnInit(){

      }
  }