import { NotificationService } from './../notification-handler/notifcation.service';
import { Injectable, ErrorHandler, Injector } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorService } from '../error-service/error.service';

@Injectable({
  providedIn: 'root'
})
export class GlobalErrorHandlerService implements ErrorHandler {
  constructor(private injector: Injector) { }
  handleError(error: Error | HttpErrorResponse): void {
    const errorService = this.injector.get(ErrorService);
    const notifier = this.injector.get(NotificationService);

    let message;

    if (error instanceof HttpErrorResponse) {
      message = errorService.getServerMessage(error);
      notifier.showSnackBar(error.error);
    } else {
      message = errorService.getClientMessage(error);
    }
    return;
  }
}
