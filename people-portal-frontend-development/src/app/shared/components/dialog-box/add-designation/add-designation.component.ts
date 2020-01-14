import { Component, OnInit, Inject } from '@angular/core';
import { FormControl, FormArray, FormGroup, Validators, FormBuilder } from '@angular/forms';
import { ApiService } from 'src/app/shared/services/api-service/api.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { HttpResponse } from '@angular/common/http';

@Component({
  selector: 'app-add-designation',
  templateUrl: './add-designation.component.html',
  styleUrls: ['./add-designation.component.scss']
})
export class AddDesignationComponent implements OnInit {

  designationsData = new FormControl();
  department;
  departmentId: string;
  designations = [];
  levelName: string;
  public AddDesignationFormGroup: FormGroup;
  constructor(
    private apiService: ApiService,
    private fb: FormBuilder,
    private matDialogRef: MatDialogRef<AddDesignationComponent>,
    @Inject(MAT_DIALOG_DATA) data) {
    if (data) {
      this.department = data.name;
      this.departmentId = data.id;
      this.getDesignation(this.departmentId);
    }

    this.AddDesignationFormGroup = this.fb.group(
      {
        department: new FormControl(this.department, [Validators.required]),
        addDesignations: this.fb.array([this.addOtherDesignationFormGroup()])
      },
    );
  }
  private unsubscribe: Subject<void> = new Subject();

  public hasError = (controlName: string, errorName: string) => {
    return this.AddDesignationFormGroup.controls[controlName].hasError(errorName);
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

  levelSubmit() {
    const body = {
      departmentId: this.departmentId,
      newLevelName: this.levelName,
      designationId: this.designationsData.value
    }
    this.matDialogRef.close(body)
  }



  get formData() { return <FormArray>this.AddDesignationFormGroup.get('addDesignations'); }

  addButtonClick(): void {
    (<FormArray>this.AddDesignationFormGroup.get('addDesignations')).push(this.addOtherDesignationFormGroup());
  }
  removeButtonClick(): void {
    var length = (<FormArray>this.AddDesignationFormGroup.get('addDesignations')).length;
    (<FormArray>this.AddDesignationFormGroup.get('addDesignations')).removeAt(length - 1);
  }

  addOtherDesignationFormGroup(): FormGroup {
    return this.fb.group({
      designation: new FormControl('', [Validators.required])
    });
  }

  onSubmitDesignation(formData) {
    let tempArray = []
    formData.value.addDesignations.forEach(value => {
      tempArray.push(value.designation)

    })

    const body = {
      departmentId: this.departmentId,
      newDesignations: tempArray
    }

    this.matDialogRef.close(body)
  }

}



