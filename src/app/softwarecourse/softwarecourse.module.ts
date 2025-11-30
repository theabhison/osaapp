import { MaterialModule } from './../material/material.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SoftwarecourseRoutingModule } from './softwarecourse-routing.module';
import { CrashcourseComponent } from './crashcourse/crashcourse.component';
import { ProfessionalcourseComponent } from './professionalcourse/professionalcourse.component';


@NgModule({
  declarations: [
    CrashcourseComponent,
    ProfessionalcourseComponent
  ],
  imports: [
    CommonModule,
    MaterialModule,
    SoftwarecourseRoutingModule
  ]
})
export class SoftwarecourseModule { }
