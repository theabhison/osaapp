import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { AddprofileComponent } from './profiles/addprofile/addprofile.component';
import { EditprofileComponent } from './profiles/editprofile/editprofile.component';
import { ViewprofileComponent } from './profiles/viewprofile/viewprofile.component';
import { DeleteprofileComponent } from './profiles/deleteprofile/deleteprofile.component';


@NgModule({
  declarations: [
    AddprofileComponent,
    EditprofileComponent,
    ViewprofileComponent,
    DeleteprofileComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule
  ]
})
export class DashboardModule { }
