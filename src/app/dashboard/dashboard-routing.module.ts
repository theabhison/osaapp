import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ViewprofileComponent } from './profiles/viewprofile/viewprofile.component';
import { AddprofileComponent } from './profiles/addprofile/addprofile.component';
import { EditprofileComponent } from './profiles/editprofile/editprofile.component';
import { DeleteprofileComponent } from './profiles/deleteprofile/deleteprofile.component';
import { JobsComponent } from '../components/jobs/jobs.component';
import { InboxComponent } from './inbox/inbox.component';
import { MessagesComponent } from './messages/messages.component';
import { NotificationComponent } from './notification/notification.component';
import { StarDatingComponent } from './star-dating/star-dating.component';
import { ResumesComponent } from './resumes/resumes.component';

const routes: Routes = [
  {
    path:'profiles',
    component:ViewprofileComponent,
    //canActivate:[],
    children:[
      {
        path:'add-profile',
        component:AddprofileComponent
      },
      {
        path:'view-profile',
        component:ViewprofileComponent
      },
      {
        path:'edit-profile',
        component:EditprofileComponent
      },
      {
        path:'delete-profile',
        component:DeleteprofileComponent
      },
    ]
  },
  {
     path:'jobs',
     component: JobsComponent,
  },

  {
    path:'inbox',
    component:InboxComponent
  },
  {
    path:'messages',
    component:MessagesComponent
  },
  {
    path:'notifications',
    component:NotificationComponent
  },
  {
    path:'startrating',
    component:StarDatingComponent
  }
  ,
  {
    path:'resumes',
    component:ResumesComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
