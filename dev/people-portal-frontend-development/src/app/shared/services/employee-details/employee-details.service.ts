import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { EmployeeDetails } from '../../models/employee-details.model';
import { ApiService } from '../api-service/api.service';


// export interface User {
//   FirstName: string;
//   LastName: string;
//   MiddleName: string;
//   PhoneNumber: string;
//   DOB: Date;
//   WorkExperience: number

// }

// const date = new Date()
// const fakeData: User = {
//   FirstName: 'Nihar',
//   LastName: 'SOnawane',
//   MiddleName: 'G',
//   PhoneNumber: '1234567',
//   DOB: new Date(),
//   WorkExperience: 9,
// };


@Injectable({
  providedIn: 'root'
})
export class EmployeeDetailsService {

  empData = {
    id: '',
    firstName: '',
    middleName: '',
    lastName: '',
    personalEmail: '',
    dateOfBirth: '',
    gender: '',
    experience: '',
    companyId: '',
    phoneNumber: '',
    languages: '',
    companyEmail: '',
    workShift: '',
    permanentContactInfo: '',
    presentContactInfo: '',
    emergencyContact: '',
    departmentName: '',
    designationTitle: '',
    primarySkill: {
      id: '',
      name: '',
    },
    secondarySkill: [],
  };
  constructor(
    private api: ApiService
  ) {
    
  }

  loadUser() {
    // return of<EmployeeDetails>(empData).pipe(
    //   delay(1000)
    // );
  }
}
