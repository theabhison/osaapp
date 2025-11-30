import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { RegisterEmployerComponent } from './components/register-employer/register-employer.component';
import { SignupComponent } from './signup/signup.component';
import { SignInComponent } from './sign-in/sign-in.component';
import { TellAFriendComponent } from './components/tell-a-friend/tell-a-friend.component';

import { AllcoursesComponent } from './components/courses/allcourses/allcourses.component';
import { frontauthGuard } from './frontauth.guard';
import { AboutpageComponent } from './components/aboutpage/aboutpage.component';
import { ContactusComponent } from './contactus/contactus.component';
import { AchiversComponent } from './components/achivers/achivers.component';
import { PrifileComponent } from './components/prifile/prifile.component';
import { PackagesComponent } from './components/packages/packages.component';
import { PaymentComponent } from './components/packages/payment/payment.component';
import { MembershipcardComponent } from './components/membershipcard/membershipcard.component';
import { MembershiplanComponent } from './components/packages/membershiplan/membershiplan.component';
import { CareerComponent } from './components/career/career.component';
import { authGuard } from './guards/auth.guard';
import { TrainingalleryComponent } from './components/trainingallery/trainingallery.component';


const routes: Routes = [
  {
   path:'',
   redirectTo:'home',
   pathMatch:'full'
  },

  {
    path:'home',
    component:HomeComponent

  },
  {
 path:'employer',
 component:RegisterEmployerComponent,
 canActivate:[authGuard]

  },

  {
path:'signin',
component:SignInComponent
  },
  {
    path:'signup',
    component:SignupComponent
      },
      {
        path:'courses',
        component:AllcoursesComponent
          },

  {
    path:'useradmin',
    loadChildren:()=> import('./useradmin/useradmin.module').then((m)=>m.UseradminModule)
  },
  {
    path:'courses',
    loadChildren:()=> import('./components/courses/courses.module').then((m)=>m.CoursesModule),

  },
  {
    path: 'software-courses',
    loadChildren: () => import('./softwarecourse/softwarecourse.module').then(m => m.SoftwarecourseModule)
  }
  ,
  {
    path:'industry',
    loadChildren:()=>import('./components/industries/industries.module').then((m)=>m.IndustriesModule)
  },
  {
    path:'aboutus',
    component:AboutpageComponent
  },
  {
    path:'contactus',
    component:ContactusComponent
  },{
    path:'achivers',
    component:AchiversComponent
  },{
    path:'profile',
    component:PrifileComponent
  },{
    path:'packages',
    component:PackagesComponent,



  },
  {
    path:'membership',
    component:MembershiplanComponent
  }
  ,
  {path:'packages/:id',component:PaymentComponent}
  ,
  {
    path:'career',
    component:CareerComponent
  }
,
{
  path:'gallery',
  component:TrainingalleryComponent
}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
