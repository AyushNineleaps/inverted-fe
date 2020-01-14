import { Injectable, NgZone } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor(private snackBar: MatSnackBar, private ngZone: NgZone) { }


  showSnackBar(message) {
    const config = new MatSnackBarConfig();
    config.verticalPosition = 'bottom';
    config.horizontalPosition = 'center';
    config.panelClass = ['success-snackbar']
    config.duration = 3000;
    this.ngZone.run(() => {
      this.snackBar.open(message, 'X', config);
    });

  }
}
