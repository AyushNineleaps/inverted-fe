import { ErrorService } from './services/error-service/error.service';
import { GlobalErrorHandlerService } from './services/error-handler/global-error-handler.service';
import { NotificationService } from './services/notification-handler/notifcation.service';
import { LoaderService } from './services/loader-service/loader.service';
import { NgModule, ErrorHandler } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { httpInterceptorProviders } from './services/interceptors';
import { ApiService } from './services/api-service/api.service';
import { HttpService } from './services/http-service/http.service';
import { LayoutModule } from '@angular/cdk/layout';

@NgModule({
  declarations: [],
  imports: [CommonModule, HttpClientModule, LayoutModule],
  exports: [HttpClientModule, LayoutModule],
  providers: [
    httpInterceptorProviders,
    ApiService,
    HttpService,
    LoaderService,
    NotificationService,
    ErrorService,
    { provide: ErrorHandler, useClass: GlobalErrorHandlerService },
  ]
})
export class CoreModule { }
