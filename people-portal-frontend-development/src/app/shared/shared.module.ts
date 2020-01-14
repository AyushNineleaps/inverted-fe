import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './material.module';
import { LoaderComponent } from './components/loader/loader.component';
import { NotificationService } from '../shared/services/notification-handler/notifcation.service';
import { FlexLayoutModule } from '@angular/flex-layout';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';

@NgModule({
  declarations: [LoaderComponent, PageNotFoundComponent],
  imports: [CommonModule, MaterialModule, FormsModule, ReactiveFormsModule, FlexLayoutModule],
  exports: [MaterialModule, LoaderComponent, FormsModule, ReactiveFormsModule, FlexLayoutModule],
  providers: [NotificationService]
})
export class SharedModule { }
