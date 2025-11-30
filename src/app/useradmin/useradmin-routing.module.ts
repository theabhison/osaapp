import { authGuard } from './../guards/auth.guard';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainpanelComponent } from './mainpanel/mainpanel.component';
import { AdminloginComponent } from './components/adminlogin/adminlogin.component';
import { NotificationComponent } from './components/notification/notification.component';
import { AddEmployerComponent } from './modules/employers/add-employer/add-employer.component';
import { ViewEmployerComponent } from './modules/employers/view-employer/view-employer.component';
import { AddCoursesComponent } from './modules/courses/add-courses/add-courses.component';
import { ViewCoursesComponent } from './modules/courses/view-courses/view-courses.component';
import { AddpackagesComponent } from './modules/packages/addpackages/addpackages.component';
import { AddjobComponent } from './modules/jobs/addjob/addjob.component';
import { ViewjobsComponent } from './modules/jobs/viewjobs/viewjobs.component';
import { AdmembershipComponent } from './modules/memberships/admembership/admembership.component';
import { ViewmembershipComponent } from './modules/memberships/viewmembership/viewmembership.component';
import { UserpanelComponent } from './components/userpanel/userpanel.component';
import { ProfileComponent } from './components/profile/profile.component';
import { HomeComponent } from '../useradmin/components/home/home.component';
import { AddpremiumComponent } from './components/addpremium/addpremium.component';
import { AllcourseComponent } from './components/allcourse/allcourse.component';
// import { authGuard } from '../guards/admin.guard';
import { ActivedpremiumComponent } from './components/activedpremium/activedpremium.component';
// import { authGuard } from '../guards/auth.guard';
import { RegisteruserviewComponent } from './components/registeruserview/registeruserview.component';
import { ActivateuserComponent } from './components/activateuser/activateuser.component';
import { MoreDetailsComponent } from './modules/employers/more-details/more-details.component';
import { ShowemployerComponent } from './modules/employers/moredetails/showemployer/showemployer.component';
import { EarlyBirdNotificationComponent } from './modules/early-bird-notification/early-bird-notification.component';
// import { authGuard } from '../guards/auth.guard';

const routes: Routes = [


  {
    path:'',
    redirectTo : 'login',
    pathMatch: 'full',
  },
  {
    path:'login',
    component:AdminloginComponent,
    data: { title: 'Login' },
  },








  {
    path: 'jobs',
    loadChildren: () => import('./modules/jobs/jobs.module').then(m => m.JobsModule)
  },
  {
    path: 'newsletters',
    loadChildren: () => import('./modules/newsletters/newsletters.module').then(m => m.NewslettersModule)
  },


  {
    path: 'interviews',
    loadChildren: () => import('./modules/interviews/interviews.module').then(m => m.InterviewsModule)
  },
  {
    path: 'resumes',
    loadChildren: () => import('./modules/resumes/resumes.module').then(m => m.ResumesModule)
  },


  {
    path: 'useradmin/mainpanel',
    component: MainpanelComponent,

    children: [
      {
        path:'',
        component:HomeComponent,
        // canActivate: [authGuard]



      },
      {
        path: 'candidates',
        loadChildren: () => import('./modules/candidates/candidates.module').then(m => m.CandidatesModule)
      },
      {
        path: 'packages',
        loadChildren: () => import('./modules/packages/packages.module').then(m => m.PackagesModule)
      },
      {
        path:'home',
        component:HomeComponent,
        // canActivate: [authGuard]

      },
      {
        path: 'addcourse',
        component:AddCoursesComponent,
        // canActivate: [authGuard]
      },
      {
        path:'notification',
        component:NotificationComponent,
        // canActivate: [authGuard]

      },
      {
        path: 'viewcourse',
       component:ViewCoursesComponent,
      //  canActivate: [authGuard]
      },

     {
        path:'add-packages',
        component:AddpackagesComponent,
        // canActivate: [authGuard]
      },
      {
        path:'addjob',
        component:AddjobComponent,
        // canActivate: [authGuard]
      },
      {
        path:'viewjob',
        component:ViewjobsComponent,
        // canActivate: [authGuard]
      },{
        path:'addmember',
        component:AdmembershipComponent,
        // canActivate: [authGuard]
      },
      {
        path:'viewmember',
        component:ViewmembershipComponent,
        // canActivate: [authGuard]
      },{
        path:'userpanel',
        component:UserpanelComponent
      },{
        path:'profile',
        component:ProfileComponent
      },

      {
        path:'moredetails',
        component:MoreDetailsComponent,
        canActivate: [authGuard],
      },

      {
        path: 'courses',
        loadChildren: () => import('./modules/courses/courses.module').then(m => m.CoursesModule),
        canActivate: [authGuard],

      },
      {
        path: 'employers',
        loadChildren: () => import('./modules/employers/employers.module').then(m => m.EmployersModule),
        // canActivate: [authGuard],
      },
      {
        path: 'memberships',
        loadChildren: () => import('./modules/memberships/memberships.module').then(m => m.MembershipsModule)
      },
      {
        path:'addpremium',
        component:AddpremiumComponent,
        // canActivate: [authGuard],

    },


    {
      path:'activepremium',
      component:ActivedpremiumComponent,
      // canActivate:[authGuard],
      children:[
        {path:'add-employeractive/:id',component:ShowemployerComponent }
      ]
  },
  {
    path:'notifiaction',
    component:EarlyBirdNotificationComponent
  },
  {
    path:'emailnotification',
    component:NotificationComponent
  }
  ,
  {
    path:'job',
    loadChildren:()=> import('./modules/jobs/jobs.module').then(m=>m.JobsModule)
  },
    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UseradminRoutingModule { }
