import { NgModule } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';

import { CoursesRoutingModule } from './courses-routing.module';
import { ProfessionalCoursesComponent } from './professional-courses/professional-courses.component';
import { AllcoursesComponent } from './allcourses/allcourses.component';
import { HeaderComponent } from '../../common/header/header.component';
import { MaterialModule } from '../../material/material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FooterComponent } from '../../common/footer/footer.component';
import { RouterLink } from '@angular/router';
import { InstructorComponent } from '../instructor/instructor.component';


@NgModule({
  declarations: [
    ProfessionalCoursesComponent,
    AllcoursesComponent,
    // FooterComponent




  ],
  imports: [
    CommonModule,
    MaterialModule,
    CoursesRoutingModule,
    ReactiveFormsModule,
    CurrencyPipe,
    RouterLink,
    InstructorComponent





  ]
})
export class CoursesModule { }
