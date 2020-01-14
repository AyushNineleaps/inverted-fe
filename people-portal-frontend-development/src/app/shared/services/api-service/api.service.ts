import { API_NAME } from '../api-paths/api-paths';
import { HttpService } from './../http-service/http.service';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { map, timeout } from 'rxjs/operators';
import { PrimarySkill, Department, Designation } from '../../../feature/employee/add-employee/employee.model';
import { OrgConfiguration } from 'src/app/feature/admin-panel/configurations/organisation-configuration/organisation-configuration.model';
import { EmployeeDetails } from 'src/app/feature/employee/employee-list/Employee.model';

@Injectable({
  providedIn: "root"
})
export class ApiService {

  constructor(private httpService: HttpService) { }
  public timeout = 120000;


  deleteEmployee(guid): Observable<HttpResponse<EmployeeDetails[]>> {
    return this.httpService.callApi('DELETEBYQUERY', '', API_NAME.deleteEmployees, guid).pipe(
      timeout(this.timeout),
      map((employees: HttpResponse<EmployeeDetails[]>) => {
        return employees;
      })
    );
  }

  addSingleEmployee(body): Observable<HttpResponse<any>> {
    return this.httpService
      .callApi("POST", body, API_NAME.addSingleEmployee, "")
      .pipe(
        timeout(this.timeout),
        map((employee: HttpResponse<any>) => {
          return employee;
        })
      );
  }

  getPrimarySkill(): Observable<HttpResponse<PrimarySkill[]>> {
    return this.httpService
      .callApi("GET", '', API_NAME.primarySkills, "")
      .pipe(
        timeout(this.timeout),
        map((skills: HttpResponse<PrimarySkill[]>) => {
          return skills;
        })
      );
  }


  getEmpDetails(guId): Observable<HttpResponse<EmployeeDetails[]>> {
    return this.httpService
      .callApi("GETBYPARAMS", '', API_NAME.getEmployeeDetails, guId)
      .pipe(
        timeout(180000),
        map((employeeDetails: HttpResponse<EmployeeDetails[]>) => {
          return employeeDetails;
        })
      );
  }


  //DEPARTMENTS
  getDepartments(): Observable<HttpResponse<Department[]>> {
    return this.httpService
      .callApi("GET", '', API_NAME.department, "")
      .pipe(
        timeout(this.timeout),
        map((departments: HttpResponse<Department[]>) => {
          return departments;
        })
      );
  }
  addDepartments(body): Observable<HttpResponse<Department[]>> {
    return this.httpService
      .callApi("POST", body, API_NAME.department, "")
      .pipe(
        timeout(this.timeout),
        map((departments: HttpResponse<Department[]>) => {
          return departments;
        })
      );
  }
  removeDepartments(params): Observable<HttpResponse<Department[]>> {
    return this.httpService
      .callApi("DELETEBYPARAMS", '', API_NAME.department, params)
      .pipe(
        timeout(this.timeout),
        map((departments: HttpResponse<Department[]>) => {
          return departments;
        })
      );
  }

  //DEPARTMENT END 


  //LEVELS
  fetchAllLevels(params): Observable<HttpResponse<OrgConfiguration[]>> {
    return this.httpService
      .callApi("GETBYPARAMS", '', API_NAME.fetchAllLevels, params)
      .pipe(
        timeout(this.timeout),
        map((levels: HttpResponse<OrgConfiguration[]>) => {
          return levels;
        })
      );
  }

  //FEATURES LIST
  getFeaturesList(params): Observable<HttpResponse<OrgConfiguration[]>> {
    return this.httpService
      .callApi("GETBYPARAMS", '', API_NAME.fetchFeatures, params)
      .pipe(
        timeout(this.timeout),
        map((levels: HttpResponse<OrgConfiguration[]>) => {
          return levels;
        })
      );
  }


  getDesignations(param): Observable<HttpResponse<Designation[]>> {
    return this.httpService
      .callApi("GETBYPARAMS", '', API_NAME.designations, param)
      .pipe(
        timeout(this.timeout),
        map((designations: HttpResponse<Designation[]>) => {
          return designations;
        })
      );
  }
  getDepartmentDesignations(param): Observable<HttpResponse<Designation[]>> {
    return this.httpService
      .callApi("GETBYPARAMS", '', API_NAME.fetchDeptDesignations, param)
      .pipe(
        timeout(this.timeout),
        map((designations: HttpResponse<Designation[]>) => {
          return designations;
        })
      );
  }
  addNewLevel(body): Observable<HttpResponse<any>> {
    return this.httpService
      .callApi("POST", body, API_NAME.addNewLevel, '')
      .pipe(
        timeout(this.timeout),
        map((newLevels: HttpResponse<any>) => {
          return newLevels;
        })
      );
  }
  addNewDesignation(body): Observable<HttpResponse<any>> {
    return this.httpService
      .callApi("POST", body, API_NAME.addNewDesignation, '')
      .pipe(
        timeout(this.timeout),
        map((newDesignation: HttpResponse<any>) => {
          return newDesignation;
        })
      );
  }


  uploadImage(body, guId): Observable<HttpResponse<any>> {
    return this.httpService.callApi('POSTBYPARAMS', body, API_NAME.uploadImage, guId).pipe((timeout(this.timeout)),
      map((imageData: HttpResponse<any>) => {
        return imageData;
      })
    );
  }


}
