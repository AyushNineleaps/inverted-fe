import {HttpClient} from '@angular/common/http'
import { Observable } from 'rxjs';
import {environment} from 'src/environments/environment';
import { EmployeeDetails } from './Employee.model';
import { Employee } from '../add-employee/employee.model';


export class EmployeeHttpDatabase {
    constructor(private _httpClient: HttpClient) {}
      getEmployees(page: number): Observable<any> {
     
      const requestUrl =environment.BASE_URL+'/employees/allEmployeeDetails/';
          page=page+1;
          return this._httpClient.get<EmployeeDetails>(requestUrl+page);
    }
}