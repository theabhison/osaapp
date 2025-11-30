import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmployersRoutingModule } from './employers-routing.module';
import { AddEmployerComponent } from './add-employer/add-employer.component';
import { DeleteEmployerComponent } from './delete-employer/delete-employer.component';
import { EditEmployerComponent } from './edit-employer/edit-employer.component';
import { ViewEmployerComponent } from './view-employer/view-employer.component';
import { RouterLink } from '@angular/router';
import { MaterialModule } from '../../../material/material.module';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { MoreDetailsComponent } from './more-details/more-details.component';
import { ViewfullEmployerComponent } from './moredetails/viewfull-employer/viewfull-employer.component';
import { ShowemployerComponent } from './moredetails/showemployer/showemployer.component';
import { PackageshowComponent } from './moredetails/packageshow/packageshow.component';
import { InterviewComponent } from './interview/interview.component';
import { TestassignmentComponent } from './testassignment/testassignment.component';
import { CreatetestComponent } from './createtest/createtest.component';
import { SelectedComponent } from './selected/selected.component';
import { EmployerPipe } from '../../pipes/employer.pipe';


@NgModule({
  declarations: [
    AddEmployerComponent,
    DeleteEmployerComponent,
    EditEmployerComponent,
    ViewEmployerComponent,
    MoreDetailsComponent,
    ViewfullEmployerComponent,
    ShowemployerComponent,
    PackageshowComponent,
    InterviewComponent,
    TestassignmentComponent,
    CreatetestComponent,
    SelectedComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    EmployersRoutingModule,
    MaterialModule,
    FormsModule,
   

  ]
})
export class EmployersModule { }
