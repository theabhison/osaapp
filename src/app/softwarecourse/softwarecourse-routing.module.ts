import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CrashcourseComponent } from './crashcourse/crashcourse.component';
import { ProfessionalcourseComponent } from './professionalcourse/professionalcourse.component';
import { authGuard } from '../guards/auth.guard';

const routes: Routes = [

  {
    path:'crash-course',
    component:CrashcourseComponent,
    canActivate:[authGuard]
  },
  {
    path:'professional-course',
    component:ProfessionalcourseComponent,
    canActivate:[authGuard]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SoftwarecourseRoutingModule { }
