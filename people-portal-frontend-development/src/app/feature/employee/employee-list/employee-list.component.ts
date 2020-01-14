import { HttpClient, HttpResponse } from '@angular/common/http';
import { Component, ViewChild, AfterViewInit, OnInit } from '@angular/core';
import { merge, Observable, of as observableOf, Subscription, Subject } from 'rxjs';
import { catchError, map, startWith, switchMap, takeUntil } from 'rxjs/operators';
import { ApiService } from 'src/app/shared/services/api-service/api.service';
import { EmployeeDetails } from './Employee.model';
import { MatTableDataSource, MatSort, MatPaginator } from '@angular/material';
import { Router } from '@angular/router';
import { EmployeeHttpDatabase } from './EmployeeDataSource';
/* Copyright © 2020 NineLeaps Technologies Pvt Ltd ALL Rights Reserved,
* No part of this software can be modified or edited without permissions */
@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent implements AfterViewInit {
  displayedColumns: string[] = ['id', 'name', 'designation', 'experience', 'actions'];
  dataSource = new MatTableDataSource;
  exampleDatabase: EmployeeHttpDatabase | null;
  data: EmployeeDetails[] = [];
  resultsLength = 0;
  isLoadingResults = true;
  isRateLimitReached = false;
  @ViewChild(MatPaginator, { static: false }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: false }) sort: MatSort;
  private unsubscribe: Subject<void> = new Subject();
  constructor(private apiService: ApiService, private route: Router
    , private httpClient: HttpClient) {
  }
  ngAfterViewInit() {
    this.getDataSource();
  }
  getDataSource() {
    this.exampleDatabase = new EmployeeHttpDatabase(this.httpClient);
    // If the user changes the sort order, reset back to the first page.
    this.sort.sortChange.subscribe(() => { this.paginator.pageIndex = 0; }
    );
    merge(this.sort.sortChange, this.paginator.page)
      .pipe(
        startWith({}),
        switchMap(() => {
          this.isLoadingResults = true;
          return this.exampleDatabase!.getEmployees(
            this.paginator.pageIndex);
        }),
        map(data => {
          // Flip flag to show that loading has finished.
          this.isLoadingResults = false;
          this.resultsLength = data.record.total;
          this.dataSource.data = data.data;
          this.dataSource.sort = this.sort;
          console.log(this.paginator.pageIndex);
          console.log(data);
          return data.items;
        }),
        catchError(() => {
          this.isLoadingResults = false;
          return observableOf([]);
        })
      ).pipe(takeUntil(this.unsubscribe)).subscribe(data => this.data = data);
  }
  ngOnDestroy() {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }
  deleteEmployee(guId) {
    const query = {
      id: guId
    }
    this.apiService.deleteEmployee(query).pipe(takeUntil(this.unsubscribe)).subscribe((data: HttpResponse<any>) => {
      this.getDataSource();
      console.log(data);
    })
  }
  applyFilter(filterValue: string) {
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
}