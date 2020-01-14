import { Component, OnInit, ElementRef, ViewChild } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators
} from "@angular/forms";
import { Observable, Subject } from "rxjs";
import { map, startWith, takeUntil } from "rxjs/operators";
import { MatDialog } from "@angular/material/dialog";
import { EmployeeReviewComponent } from "../../../shared/components/dialog-box/employee-review/employee-review.component";
import { PrimarySkill, Department, Designation } from "./employee.model";
import { ApiService } from "../../../shared/services/api-service/api.service";
import { HttpResponse } from "@angular/common/http";

@Component({
  selector: "app-add-employee",
  templateUrl: "./add-employee.component.html",
  styleUrls: ["./add-employee.component.scss"]
})
export class AddEmployeeComponent implements OnInit {
  private unsubscribe: Subject<void> = new Subject();
  myControl = new FormControl();
  options: PrimarySkill[] = [];
  filteredOptions: Observable<PrimarySkill[]>;

  departments: Department[] = [];

  isLinear = false;
  firstFormGroup: FormGroup;
  secondFormGroup: FormGroup;
  formContainerGroup: FormGroup;
  gender = ["Male", "Female"];

  constructor(
    private _formBuilder: FormBuilder,
    public dialog: MatDialog,
    private apiservice: ApiService
  ) { }

  ngOnInit() {
    // this.getPrimarySkills();

    this.getDepartments();
    // this.getDesignation();
    this.formContainerGroup = this._formBuilder.group({
        firstNameCtrl: ["",  ],
        middleNameCtrl: [""],
        lastNameCtrl: ["",  ],
        dojCtrl: ["",  ],
        dobCtrl: ["",  ],
        phoneNumberCtrl: ["",  ],
        genderCtrl: ["",  ],
        employeeIdCtrl: ["",  ],
        primarySkillCtrl: [""],
        githubLink:[""],
        linkedInLink:[""],
        companyEmailCtrl: [
          "",
          Validators.compose([
             ,
            Validators.pattern("^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$")
          ])
        ],
        personalEmailCtrl: [
          "",
          Validators.compose([
            Validators.pattern("^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$")
          ])
        ],
        experience: ["",],
        department: ["", ],
        designation: ["",]
    })
    // this.firstFormGroup = this.initializeFirstForm();
    // this.secondFormGroup = this.initializeSecondForm();

    this.filteredOptions = this.myControl.valueChanges.pipe(
      startWith(""),
      map(value => (typeof value === "string" ? value : value.name)),
      map(name => (name ? this._filter(name) : this.options.slice()))
    );
  }

  displayFn(user?: PrimarySkill): string | undefined {
    return user ? user.name : undefined;
  }

  private _filter(name: string): PrimarySkill[] {
    const filterValue = name.toLowerCase();

    return this.options.filter(
      option => option.name.toLowerCase().indexOf(filterValue) === 0
    );
  }

  // initializeFirstForm(){
  //  return this._formBuilder.group({
  //     firstNameCtrl: ["", Validators.required],
  //     middleNameCtrl: [""],
  //     lastNameCtrl: ["", Validators.required],
  //     dojCtrl: ["", Validators.required],
  //     dobCtrl: ["", Validators.required],
  //     phoneNumberCtrl: ["", Validators.required],
  //     genderCtrl: ["", Validators.required],
  //     employeeIdCtrl: ["", Validators.required],
      

  //     companyEmailCtrl: [
  //       "",
  //       Validators.compose([
  //         Validators.required,
  //         Validators.pattern("^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$")
  //       ])
  //     ],
  //     personalEmailCtrl: [
  //       "",
  //       Validators.compose([
  //         Validators.pattern("^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$")
  //       ])
  //     ]
  //   });

  // }

  // initializeSecondForm(){
  //   return this._formBuilder.group({
  //     experience: ["", Validators.required],
  //     department: ["", Validators.required],
  //     designation: ["", Validators.required]
  //   });
  // }

  openDialog(): void {
    // if (this.secondFormGroup.status == "VALID") {
    const dialogRef = this.dialog.open(EmployeeReviewComponent, {
      width: "750px",
       data:this.formContainerGroup.value
    });

    dialogRef.afterClosed().subscribe(result => {
    });
    // }
  }

  getPrimarySkills() {

    this.apiservice
      .getPrimarySkill()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((data: HttpResponse<PrimarySkill[]>) => {
        this.options = data.body;
      });
  }


  getDepartments() {
    // this.apiservice.getDepartments().pipe(takeUntil(this.unsubscribe)).subscribe((res: HttpResponse<any>) => {
    //   if (res.status == 200) {
    //     this.departments = res.body.data;
    //   }

    // })
  }

  getDesignation() {
    // console.log(this.secondFormGroup.value.department);
    // this.apiservice
    //   .getDesignations(this.secondFormGroup.value.department)
    //   .pipe(takeUntil(this.unsubscribe))
    //   .subscribe((data: HttpResponse<Designation[]>) => {
    //     console.log(data);
    //     // this.departments = data.body;
    //   });
  }

  testing() {
    console.log(this.secondFormGroup.value.primarySkill);
    console.log(this.filteredOptions);
    console.log(this.myControl);
  }

  ngOnDestroy() {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }

}
