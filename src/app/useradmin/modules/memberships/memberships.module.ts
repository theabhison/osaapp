import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MembershipsRoutingModule } from './memberships-routing.module';
import { AdmembershipComponent } from './admembership/admembership.component';
import { ViewmembershipComponent } from './viewmembership/viewmembership.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../../../material/material.module';


@NgModule({
  declarations: [
    AdmembershipComponent,
    ViewmembershipComponent
  ],
  imports: [
    MaterialModule,
    CommonModule,
    MembershipsRoutingModule,
    ReactiveFormsModule,
    CommonModule,
    FormsModule
  ]
})
export class MembershipsModule { }
