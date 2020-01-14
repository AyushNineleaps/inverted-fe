import { LoaderInterceptorService } from './loader-interceptor/loader-interceptor.service';
import { HttpInterceptorService } from './http-interceptor/http-interceptor.service';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

export const httpInterceptorProviders = [
    { provide: HTTP_INTERCEPTORS, useClass: HttpInterceptorService, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptorService, multi: true }
];
