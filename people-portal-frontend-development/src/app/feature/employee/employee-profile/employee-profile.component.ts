import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpEventType, HttpResponse } from '@angular/common/http';
import { ApiService } from 'src/app/shared/services/api-service/api.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { log } from 'util';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { FormControl, FormGroup, FormBuilder, Validators, NgForm } from '@angular/forms';
import { EmployeeDetailsService } from 'src/app/shared/services/employee-details/employee-details.service';
import { EmployeeDetails } from 'src/app/shared/models/employee-details.model';
import { ENTER, COMMA } from '@angular/cdk/keycodes';
import { MatChipInputEvent } from '@angular/material';

export interface Fruit {
  name: string;
}

@Component({
  selector: 'app-employee-profile',
  templateUrl: './employee-profile.component.html',
  styleUrls: ['./employee-profile.component.scss']
})
export class EmployeeProfileComponent implements OnInit {


  title = "https://material.angular.io/assets/img/examples/shiba2.jpg"
  bool: boolean = false;
  // visib: string;
  imageUrl: string = "https://material.angular.io/assets/img/examples/shiba2.jpg";
  selectedImage;
  employeeDetails: any;
  displaySkills: boolean = false;
  firstName: string = "Nihar";
  MiddleName: string;
  LastName: string;
  PhoneNumber: string;
  DOB: Date;
  WorkExperience: number;
  employeeID: string = "NL-403";
  designation: string = "Member of Technical Staff -II";
  department: string;
  workShift: string;
  permanentContactInfo: string;
  presentTempAddress: string;
  contactNumber: string;
  emergencyContactNumber: string;
  primarySkills: string[];
  github: string;
  linkedin: string;
  public personalInfoFormGroup: FormGroup;
  public employeeInfoFormGroup: FormGroup;
  public employeeSocialLinksFormGroup: FormGroup;
  visible = true;
  selectable = true;
  removable = true;
  addOnBlur = true;
  departments;
  designations;
  readonly separatorKeysCodes: number[] = [ENTER, COMMA];
  fruits: Fruit[] = [
    { name: 'Java' },
    { name: 'C++' },
    { name: 'Angular' },
  ];
  keywords = [];

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private emp: EmployeeDetailsService
  ) {
    this.personalInfoFormGroup = this.fb.group(
      {
        FirstName: new FormControl('', [Validators.required]),
        MiddleName: new FormControl('', [Validators.required]),
        LastName: new FormControl('', [Validators.required]),
        PhoneNumber: new FormControl('', [Validators.required]),
        WorkExperience: new FormControl('', [Validators.required]),
        DOB: new FormControl('', [Validators.required])
      }
    )

    this.employeeInfoFormGroup = this.fb.group({
      employeeID: new FormControl('', [Validators.required]),
      designation: new FormControl('', [Validators.required]),
      department: new FormControl('', [Validators.required]),
      workShift: new FormControl('', [Validators.required]),
      permanentContactInfo: new FormControl('', [Validators.required]),
      presentTempAddress: new FormControl('', [Validators.required]),
      contactNumber: new FormControl('', [Validators.required]),
      emergencyContactNumber: new FormControl('', [Validators.required]),
      primarySkills: new FormControl('', [Validators.required]),
    })

    this.employeeSocialLinksFormGroup = this.fb.group({
      github: new FormControl('', [Validators.required]),
      linkedin: new FormControl('', [Validators.required])
    })

  }
  private unsubscribe: Subject<void> = new Subject();



  ngOnInit() {
    this.personalInfoFormGroup.disable();
    this.employeeInfoFormGroup.disable();
    this.employeeSocialLinksFormGroup.disable();
    // this.apiService.getEmpDetails();
    // this.user = this.emp.loadUser().pipe(
    //   tap(user => this.personalInfoFormGroup.patchValue(user))
    // );PhoneNumber
    this.getEmployeeDepartment()
    this.getEmployeeDetails();
  }

  add(event: MatChipInputEvent): void {
    const input = event.input;
    const value = event.value;
    if ((value || '').trim()) {
      this.fruits.push({ name: value.trim() });
    }
    if (input) {
      input.value = '';
    }
    console.log('list', this.fruits);
  }

  remove(fruit: Fruit): void {
    const index = this.fruits.indexOf(fruit);
    if (index >= 0) {
      this.fruits.splice(index, 1);
    }
    console.log('list after removed', this.fruits);
  }

  editEmployeeInfo() {
    this.displaySkills = true;
    this.personalInfoFormGroup.enable();
    this.employeeInfoFormGroup.enable();
    this.bool = true;
  }

  SaveEmployeeInfo() {
    this.displaySkills = false
    this.personalInfoFormGroup.disable();
    this.employeeInfoFormGroup.disable();
  }

  handleFileInput(event) { // method to handle profile image.
    const reader = new FileReader();
    reader.onload = (e: any) => this.imageUrl = e.target.result;
    reader.readAsDataURL(event.target.files[0]);
    this.selectedImage = event.target.files[0];
  }

  submitImage(Image) {
    const formData: FormData = new FormData();
    formData.append('image', Image);
  }

  // uploadImage() {
  //   const guId = '197dcc10-81c9-4b32-9f3e-5f41b5534583';
  //   const body = {
  //     image: this.selectedImage
  //   }
  //   this.apiService.uploadImage(body, guId).pipe(takeUntil(this.unsubscribe)).subscribe((data: HttpResponse<any>) => {
  //     console.log(data);
  //   },
  //   );
  // }


  getEmployeeDepartment() {
    const guId = '7fc3a731-63dc-40c0-ba23-6a1ee6409987';
    this.apiService.getDepartments().pipe(takeUntil(this.unsubscribe)).subscribe((data: HttpResponse<any>) => {
      this.departments = data.body.data;
    });
  }

  getDesignations(department) {
    this.apiService.getDesignations(department.id).pipe(takeUntil(this.unsubscribe)).subscribe((res: HttpResponse<any>) => {
      this.designations = res.body.data;
      console.log(this.designations);

      // console.log(res.body);
    });
  }
  getEmployeeDetails() {
    const guId = '7fc3a731-63dc-40c0-ba23-6a1ee6409986';
    this.apiService.getEmpDetails(guId).pipe(takeUntil(this.unsubscribe)).subscribe((data: HttpResponse<EmployeeDetails[]>) => {
      console.log(data);

      this.employeeDetails = data.body;
      console.log(this.employeeDetails);
      this.assignEmployeePersonalDetails(this.employeeDetails.data);
      this.assignEmployeeInfo(this.employeeDetails.data);
      // this.assignEmployeeSocialLinks(this.employeeDetails.data);     
    });
  }

  assignEmployeePersonalDetails(employee) {
    this.firstName = employee.firstName;
    this.MiddleName = employee.middleName;
    this.LastName = employee.lastName;
    this.PhoneNumber = employee.phoneNumber;
    this.DOB = employee.dateOfBirth;
    this.WorkExperience = employee.experience;
  }

  assignEmployeeInfo(employee) {
    this.employeeID = employee.companyId;
    this.designation = employee.designationTiitle; //spelling mistake at backend
    this.department = employee.departmentName;
    this.workShift = employee.workShift;
    this.permanentContactInfo = employee.permanentContactInfo;
    this.presentTempAddress = employee.presentContactInfo;
    this.contactNumber = employee.phoneNumber;
    this.emergencyContactNumber = employee.emergencyContact;
  }

  // assignEmployeeSocialLinks(employee) {
  //   this.github = employee.firstName;
  //   this.linkedin = employee.middleName;

  // }

  ngOnDestroy() {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }
}
