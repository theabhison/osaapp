import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddEmployerComponent } from './add-employer/add-employer.component';
import { adminGuard } from '../../../guards/admin.guard';
import { EditEmployerComponent } from './edit-employer/edit-employer.component';
import { DeleteEmployerComponent } from './delete-employer/delete-employer.component';
import { ViewEmployerComponent } from './view-employer/view-employer.component';
import { MoreDetailsComponent } from './more-details/more-details.component';
import { ViewfullEmployerComponent } from './moredetails/viewfull-employer/viewfull-employer.component';
import { InterviewComponent } from './interview/interview.component';
import { TestassignmentComponent } from './testassignment/testassignment.component';
import { CreatetestComponent } from './createtest/createtest.component';
import { SelectedComponent } from './selected/selected.component';

const routes: Routes = [
  {
    path: '',
    canActivate: [adminGuard],
    children: [
      {path:'add-employer', component: AddEmployerComponent},
      {path:'edit-employer', component: EditEmployerComponent},
      {path:'delete-employer', component: DeleteEmployerComponent},
      {path:'view-employer', component: ViewEmployerComponent},
      {path:'add-employerDetail/:id',component:MoreDetailsComponent },
      {path:'add-employerDetails/:id',component:ViewfullEmployerComponent },
      {path:'add-interview/:id',component:CreatetestComponent },
      {
        path:'createtest',
        component:CreatetestComponent
      },
      {
        path:'selected/:id',
        component:SelectedComponent
      }

    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployersRoutingModule { }
