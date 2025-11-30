import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { JobsRoutingModule } from './jobs-routing.module';
import { AddjobComponent } from './addjob/addjob.component';
import { ViewjobsComponent } from './viewjobs/viewjobs.component';
import { RouterLink } from '@angular/router';
import { MaterialModule } from '../../../material/material.module';
import { NgSelectOption, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxSpinnerModule } from 'ngx-spinner';



@NgModule({
  declarations: [
    AddjobComponent,
    ViewjobsComponent
  ],
  imports: [
    CommonModule,
    RouterLink,
    JobsRoutingModule,
    MaterialModule,
    NgSelectModule,

    NgxSpinnerModule,

    ReactiveFormsModule,




  ]
})
export class JobsModule { }
