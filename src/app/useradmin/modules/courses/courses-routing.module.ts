import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddCoursesComponent } from './add-courses/add-courses.component';
import { ViewCoursesComponent } from './view-courses/view-courses.component';
import { DeleteCoursesComponent } from './delete-courses/delete-courses.component';
import { EditCoursesComponent } from './edit-courses/edit-courses.component';
import { adminGuard } from '../../../guards/admin.guard';
import { AddcoursetypeComponent } from './coursestype/addcoursetype/addcoursetype.component';
import { ViewcoursetypeComponent } from './coursestype/viewcoursetype/viewcoursetype.component';
import { DeletecoursetypeComponent } from './coursestype/deletecoursetype/deletecoursetype.component';
import { EditcoursetypeComponent } from './coursestype/editcoursetype/editcoursetype.component';
import { AddcoursesubtypeComponent } from './coursessubtype/addcoursesubtype/addcoursesubtype.component';
import { ViewcoursesubtypeComponent } from './coursessubtype/viewcoursesubtype/viewcoursesubtype.component';
import { DeletecoursesubtypeComponent } from './coursessubtype/deletecoursesubtype/deletecoursesubtype.component';
import { EditcoursesubtypeComponent } from './coursessubtype/editcoursesubtype/editcoursesubtype.component';

const routes: Routes = [
  {
    path: '',
    canActivate: [adminGuard],
    children: [
      { path: 'add-course', component: AddCoursesComponent },
      { path: 'view-course', component: ViewCoursesComponent },
      { path: 'delete-course', component: DeleteCoursesComponent },
      { path: 'edit-course', component: EditCoursesComponent }
    ]
  },
  {
    path: 'courses-types',
    canActivate: [adminGuard],
    children: [
      { path: 'add', component: AddcoursetypeComponent },
      { path: 'view', component: ViewcoursetypeComponent },
      { path: 'delete', component: DeletecoursetypeComponent },
      { path: 'edit', component: EditcoursetypeComponent }
    ]
  },
  {
    path: 'courses-subtypes',
    canActivate: [adminGuard],
    children: [
      { path: 'add', component: AddcoursesubtypeComponent },
      { path: 'view', component: ViewcoursesubtypeComponent },
      { path: 'delete', component: DeletecoursesubtypeComponent },
      { path: 'edit', component: EditcoursesubtypeComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CoursesRoutingModule { }
