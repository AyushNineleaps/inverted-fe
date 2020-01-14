import { GlobalErrorHandlerService } from './../../../../shared/services/error-handler/global-error-handler.service';
import { AddDesignationComponent } from './../../../../shared/components/dialog-box/add-designation/add-designation.component';
import { AddLevelsComponent } from './../../../../shared/components/dialog-box/add-levels/add-levels.component';
import { Department } from './../../../employee/add-employee/employee.model';
import { ConfigurationService } from './../configuration-service/configuration.service';
import { ApiService } from './../../../../shared/services/api-service/api.service';
import { Component, OnInit } from '@angular/core';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { MatTreeFlatDataSource, MatTreeFlattener, MatDialogConfig, MatDialog } from '@angular/material';
import { FlatTreeControl } from '@angular/cdk/tree';
import { Validators, FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { NotificationService } from '../../../../shared/services/notification-handler/notifcation.service';

@Component({
  selector: 'app-organisation-configuration',
  templateUrl: './organisation-configuration.component.html',
  styleUrls: ['./organisation-configuration.component.scss']
})




export class OrganisationConfigurationComponent implements OnInit {



  features = [
    "Feature 1",
    "Feature 2",
    "Feature 3",
    "Feature 4",
    "Feature 5",
    "Feature 6",
    "Feature 7",
  ]
  departments: any;
  selectedIndex;

  levels = []
  department;
  departmentData;
  departmentIsVisible: boolean = false;
  groupsIsVisible: boolean = false;
  featuresIsVisible: boolean = false;
  private unsubscribe: Subject<void> = new Subject();
  public AddDepartmentFormGroup: FormGroup;

  constructor(
    private apiService: ApiService,
    private helperService: ConfigurationService,
    public matDialog: MatDialog,
    private notify: NotificationService,
    private fb: FormBuilder,
    private errorHandler: GlobalErrorHandlerService

  ) {
    this.AddDepartmentFormGroup = this.fb.group(
      {
        name: new FormControl(this.department, [Validators.required]),
      },
    );

  }
  hasChild = (_: number, node) => node.expandable;


  private _transformer = (node, level: number) => {
    let levelId = 0;
    if (level == 0)
      levelId = node.levelId;

    return {
      expandable: !!node.Designations && node.Designations.length > 0,
      name: node.name,
      level: level,
      levelId: levelId,
    };
  }

  treeControl = new FlatTreeControl<any>(
    node => node.level, node => node.expandable);

  treeFlattener = new MatTreeFlattener(
    this._transformer, node => node.level, node => node.expandable, node => node.Designations
  );

  dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);


  ngOnInit() {
    this.getDepartments()
  }

  addDepartments(department) {
    this.apiService.addDepartments(department.value).pipe(takeUntil(this.unsubscribe)).subscribe((res: HttpResponse<Department[]>) => {

      if (res.status == 201) {
        this.getDepartments();
      }
    }, error => {
      this.errorHandler.handleError(error);
    })
  }


  getDepartments() {
    this.apiService.getDepartments().pipe(takeUntil(this.unsubscribe)).subscribe((res: HttpResponse<any>) => {
      if (res.status == 200) {
        this.departments = res.body.data;
      }

    }, error => {
      this.errorHandler.handleError(error);
    })
  }
  removeDepartment(id) {

    this.apiService.removeDepartments(id).pipe(takeUntil(this.unsubscribe)).subscribe((res: HttpResponse<any>) => {
      if (res.status == 200) {
        this.getDepartments()

      }
    }, error => {
      this.errorHandler.handleError(error);
    })
  }


  getLevelList(department, i) {

    this.selectedIndex = i; //Being used in HTML

    this.department = department
    this.apiService.fetchAllLevels(department.id).pipe(takeUntil(this.unsubscribe)).subscribe((res: HttpResponse<any>) => {
      let groupedData = []
      if (res.status == 200) {


        res.body.data.levelDesignations.forEach(value => {
          this.groupsIsVisible = true;
          let result = this.getDesignationData(value.designations)
          groupedData.push({ name: value.levelName, Designations: result, levelId: value.levelId })
        })
        this.dataSource.data = groupedData;
        this.levels = groupedData;
        this.scrollToGroups()
      }
    }, error => {
      this.errorHandler.handleError(error);
    })
  }


  getFeaturesList(list) {
    this.apiService.getFeaturesList(list.levelId).pipe(takeUntil(this.unsubscribe)).subscribe((res: HttpResponse<any>) => {
      if (res.status == 200) {
        let features = [];
        this.featuresIsVisible = true;
        res.body.data.features.forEach(value => {
          features.push(value)
        })
        this.features = features;
        this.scrollToFeatures()
      }
    }, error => {
      this.errorHandler.handleError(error);
    });
  }

  addNewLevel() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.data = this.department;
    dialogConfig.width = '500px';

    const dialogRef = this.matDialog.open(AddLevelsComponent, dialogConfig);
    dialogRef.afterClosed().pipe(takeUntil(this.unsubscribe)).subscribe((result: any) => {
      if (result) {
        this.apiService.addNewLevel(result).pipe(takeUntil(this.unsubscribe)).subscribe((res: HttpResponse<any>) => {
          if (res.status == 201) {
            this.getLevelList(this.department, this.selectedIndex);
          }
        }, error => {
          this.errorHandler.handleError(error);
        }
        );
      }
    }, error => {
      this.errorHandler.handleError(error);
    }
    )
  }


  addNewDesignation() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.data = this.department;
    dialogConfig.width = '500px';

    const dialogRef = this.matDialog.open(AddDesignationComponent, dialogConfig);
    dialogRef.afterClosed().pipe(takeUntil(this.unsubscribe)).subscribe((result: any) => {
      if (result) {
        this.apiService.addNewDesignation(result).pipe(takeUntil(this.unsubscribe)).subscribe((res: HttpResponse<any>) => {
          if (res.status == 200) {
            this.notify.showSnackBar('Designation Added')
          }
        }, error => {
          this.errorHandler.handleError(error);
        });
      }
    }, error => {
      this.errorHandler.handleError(error);
    }
    )
  }

  getDesignationData(designationArray) {
    let tempArray = []
    designationArray.forEach(value => {
      tempArray.push({ name: value.title, DesignationId: value.id })
    })
    return tempArray;
  }

  scrollToGroups() {
    document.querySelector('#groupsTarget').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  scrollToFeatures() {
    document.querySelector('#featuresTarget').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  ngOnDestroy() {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }

}

