import { ConfigurationService } from './configurations/configuration-service/configuration.service';
import { SharedModule } from './../../shared/shared.module';
import { AdminPanelRoutingModule } from './admin-panel-routing.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminPanelComponent } from './admin-panel/admin-panel.component';
import { OrganisationConfigurationComponent } from './configurations/organisation-configuration/organisation-configuration.component';
import { AddLevelsComponent } from 'src/app/shared/components/dialog-box/add-levels/add-levels.component';
import { AddDesignationComponent } from 'src/app/shared/components/dialog-box/add-designation/add-designation.component';
import { LoginComponent } from './auth/login/login.component';

@NgModule({
  declarations: [
    AdminPanelComponent,
    OrganisationConfigurationComponent,
    AddLevelsComponent,
    AddDesignationComponent,
    LoginComponent
  ],
  imports: [
    CommonModule,
    AdminPanelRoutingModule,
    SharedModule
  ],
  exports: [],
  entryComponents: [AddLevelsComponent, AddDesignationComponent],
  providers: [ConfigurationService]
})
export class AdminPanelModule { }
