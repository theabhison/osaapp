import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AllcoursesComponent } from './allcourses/allcourses.component';
import { ProfessionalCoursesComponent } from './professional-courses/professional-courses.component';

const routes: Routes = [
  {
    path:'allcourses',
    component:AllcoursesComponent
  },

  {
    path:'professional-courses/:id',
    component:ProfessionalCoursesComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CoursesRoutingModule { }
