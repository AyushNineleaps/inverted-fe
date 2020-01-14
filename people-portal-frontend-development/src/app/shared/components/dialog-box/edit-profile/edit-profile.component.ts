import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.scss']
})
export class EditProfileComponent implements OnInit {

  constructor(
    public dialogRef:MatDialogRef<EditProfileComponent>,
    @Inject(MAT_DIALOG_DATA)data
    ) { 
      console.log(data); 
    }

  ngOnInit() {
  }

}
