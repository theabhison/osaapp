import { CoursefilterPipe } from './../../pipes/coursefilter.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CoursesRoutingModule } from './courses-routing.module';
import { AddCoursesComponent } from './add-courses/add-courses.component';
import { ViewCoursesComponent } from './view-courses/view-courses.component';
import { DeleteCoursesComponent } from './delete-courses/delete-courses.component';
import { EditCoursesComponent } from './edit-courses/edit-courses.component';
import { MaterialModule } from '../../../material/material.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SearchPipe } from '../../../services/search.pipe';
import { NgxSpinnerModule } from 'ngx-spinner';
import { CoursesPipe } from "../../pipes/courses.pipe";
import { AddcoursetypeComponent } from './coursestype/addcoursetype/addcoursetype.component';
import { ViewcoursetypeComponent } from './coursestype/viewcoursetype/viewcoursetype.component';
import { EditcoursetypeComponent } from './coursestype/editcoursetype/editcoursetype.component';
import { DeletecoursetypeComponent } from './coursestype/deletecoursetype/deletecoursetype.component';
import { AddcoursesubtypeComponent } from './coursessubtype/addcoursesubtype/addcoursesubtype.component';
import { ViewcoursesubtypeComponent } from './coursessubtype/viewcoursesubtype/viewcoursesubtype.component';
import { EditcoursesubtypeComponent } from './coursessubtype/editcoursesubtype/editcoursesubtype.component';
import { DeletecoursesubtypeComponent } from './coursessubtype/deletecoursesubtype/deletecoursesubtype.component';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';




@NgModule({
  declarations: [
    AddCoursesComponent,
    ViewCoursesComponent,
    DeleteCoursesComponent,
    EditCoursesComponent,
    CoursefilterPipe,
    SearchPipe,

    AddcoursetypeComponent,
    ViewcoursetypeComponent,
    EditcoursetypeComponent,
    DeletecoursetypeComponent,
    AddcoursesubtypeComponent,
    ViewcoursesubtypeComponent,
    EditcoursesubtypeComponent,
    DeletecoursesubtypeComponent,

  ],
  imports: [
    CommonModule,
    CoursesRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
    RouterLink,
    FormsModule,
    NgxSpinnerModule.forRoot({ type: 'ball-scale-multiple' }),
    CoursesPipe,
    NgxMaterialTimepickerModule
],
  exports:[CoursefilterPipe],


})
export class CoursesModule { }
