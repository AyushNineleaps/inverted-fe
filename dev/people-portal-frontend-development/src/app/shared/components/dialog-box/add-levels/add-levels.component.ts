import { ApiService } from 'src/app/shared/services/api-service/api.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { Component, OnInit, Inject } from '@angular/core';
import { Subject } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { takeUntil } from 'rxjs/operators';
import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-levels',
  templateUrl: './add-levels.component.html',
  styleUrls: ['./add-levels.component.scss']
})
export class AddLevelsComponent implements OnInit {
  designationsData = new FormControl();

  department: string;
  departmentId: string;
  designations = [];
  levelName: string;
  public AddLevelFormGroup: FormGroup;
  constructor(
    private apiService: ApiService,
    private fb: FormBuilder,
    private matDialogRef: MatDialogRef<AddLevelsComponent>,
    @Inject(MAT_DIALOG_DATA) data) {
    if (data) {
      this.department = data.name;
      this.departmentId = data.id;
      this.getDesignation(this.departmentId);
    }

    this.AddLevelFormGroup = this.fb.group(
      {
        departmentId: new FormControl(this.departmentId, [Validators.required]),
        newLevelName: new FormControl('', [Validators.required]),
      },
    );


  }
  private unsubscribe: Subject<void> = new Subject();
  public hasError = (controlName: string, errorName: string) => {
    return this.AddLevelFormGroup.controls[controlName].hasError(errorName);
  }

  getDesignation(id) {
    this.apiService.getDepartmentDesignations(id).pipe(takeUntil(this.unsubscribe))
      .subscribe((data: HttpResponse<any>) => {
        this.designations = data.body.data;

      });
  }
  ngOnInit() {
  }
  ngOnDestroy() {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }

  onSubmitLevel(levelFormData) {
    levelFormData.value.designationId = this.designationsData.value;
    this.matDialogRef.close(levelFormData.value)
  }


}
