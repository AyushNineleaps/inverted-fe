import { environment } from './../../../../environments/environment';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import * as Rx from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class HttpService {
  // public BASE_URL: 'http://jsonplaceholder.typicode.com';
  constructor(private http: HttpClient) { }
  // **********************API CALLS*********************************
  public callApi(method: any, body: any, api: any, param: any): any {
    switch (method) {
      case 'POST':
        const postObserver = new Rx.Observable(observer => {
          this.post(body, api).subscribe(data => {
            observer.next(data);
          });
        });
        return postObserver;
      case 'POSTBYPARAMS':
        const postByParamsObserver = new Rx.Observable(observer => {
          this.postbyparams(body, api, param).subscribe(data => {
            observer.next(data);
          });
        });
        return postByParamsObserver;
      case 'GET':
        const getObserver = new Rx.Observable(observer => {
          this.get(api).subscribe(data => {
            observer.next(data);
          });
        });
        return getObserver;
      case 'GETBYQUERY':
        const httpgetbyquery = new Rx.Observable(observer => {
          this.getbyquery(param, api).subscribe(data => {
            observer.next(data);
          });
        });
        return httpgetbyquery;
      case 'GETBYPARAMS':
        const httpgetbyparams = new Rx.Observable(observer => {
          this.getbyparams(param, api).subscribe(data => {
            observer.next(data);
          });
        });
        return httpgetbyparams;
      case 'PUT':
        const putObserver = new Rx.Observable(observer => {
          this.put(body, api).subscribe(data => {
            observer.next(data);
          });
        });
        return putObserver;
      case 'DELETEBYPARAMS':
        const httpdelete = new Rx.Observable(observer => {
          this.deletebyparams(param, api).subscribe(data => {
            observer.next(data);
          });
        });
        return httpdelete;
      case 'DELETEBYQUERY':
        const httpquerydelete = new Rx.Observable(observer => {
          this.deletebyquery(param, api).subscribe(data => {
            observer.next(data);
          });
        });
        return httpquerydelete;
    }
  }
  private post(body: any, api: any) {
    return this.http.post(`${environment.BASE_URL}/${api}`, body, { observe: 'response' });
  }
  private postbyparams(body: any, api: any, params: any) {
    return this.http.post(`${environment.BASE_URL}/${api}/${params}`, body, { observe: 'response' });
  }
  private get(api: any) {
    return this.http.get(`${environment.BASE_URL}/${api}`, { observe: 'response' });
  }
  private getbyparams(params: any, api: any) {
    return this.http.get(`${environment.BASE_URL}/${api}/${params}`, { observe: 'response' });
  }
  private put(body: any, api: any) {
    return this.http.put(`${environment.BASE_URL}/${api}`, body, { observe: 'response' });
  }
  private getbyquery(param: any, api: any) {
    return this.http.get(`${environment.BASE_URL}/${api}`, { params: param, observe: 'response' });
  }
  
  private deletebyquery(param: any, api: any) {
    return this.http.delete(`${environment.BASE_URL}/${api}`, { params: param, observe: 'response' });
  }

  private deletebyparams(param: any, api: any) {
    return this.http.delete(`${environment.BASE_URL}/${api}/${param}`, { observe: 'response' });
  }
}