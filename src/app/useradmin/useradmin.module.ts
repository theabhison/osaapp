import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UseradminRoutingModule } from './useradmin-routing.module';
import { MainpanelComponent } from './mainpanel/mainpanel.component';
import { SidebarComponent } from './mainpanel/sidebar/sidebar.component';
import { AdminloginComponent } from './components/adminlogin/adminlogin.component';
import { NotificationComponent } from './components/notification/notification.component';
import { MaterialModule } from '../material/material.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CoursesModule } from './modules/courses/courses.module';
import { RouterLink } from '@angular/router';
import { EmployersModule } from './modules/employers/employers.module';
import { JobsModule } from './modules/jobs/jobs.module';
import { MembershipsModule } from './modules/memberships/memberships.module';
import { NgxSpinnerModule } from 'ngx-spinner';
import { UserpanelComponent } from './components/userpanel/userpanel.component';
import { ProfileComponent } from './components/profile/profile.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { ActivateuserComponent } from './components/activateuser/activateuser.component';
import { AddpremiumComponent } from './components/addpremium/addpremium.component';
import { ActivedpremiumComponent } from './components/activedpremium/activedpremium.component';
import { AdminfooterComponent } from './components/adminfooter/adminfooter.component';
import { AdminheaderComponent } from './components/adminheader/adminheader.component';
import { AllcourseComponent } from './components/allcourse/allcourse.component';
import { HomeComponent } from './components/home/home.component';
import { RegisteruserComponent } from './components/registeruser/registeruser.component';
import { RegisteruserviewComponent } from './components/registeruserview/registeruserview.component';
import { UpdateregisteruserComponent } from './components/updateregisteruser/updateregisteruser.component';
import { SelectpremiumComponent } from './components/activedpremium/selectpremium/selectpremium.component';
import { CoursesPipe } from './pipes/courses.pipe';
import { CandidatePipe } from './pipes/candidate.pipe';
import { InterviedComponent } from './components/intervied/intervied.component';
import { InterviewedCandidateComponent } from './components/interviewed-candidate/interviewed-candidate.component';
import { CandidatesModule } from './modules/candidates/candidates.module';
import { EmployerPipe } from './pipes/employer.pipe';
import { PackagesModule } from './modules/packages/packages.module';
import { EarlyBirdNotificationComponent } from './modules/early-bird-notification/early-bird-notification.component';

@NgModule({
  declarations: [
    MainpanelComponent,
    SidebarComponent,
    AdminloginComponent,
    NotificationComponent,

    UserpanelComponent,
    ProfileComponent,
    ConfirmDialogComponent,
    ActivateuserComponent,
    AddpremiumComponent,
    ActivedpremiumComponent,
    AdminfooterComponent,
    AdminheaderComponent,
    AllcourseComponent,
    HomeComponent,
    RegisteruserComponent,
    RegisteruserviewComponent,
    UpdateregisteruserComponent,
    SelectpremiumComponent,
    InterviewedCandidateComponent,

    InterviedComponent,

      EmployerPipe,
        EarlyBirdNotificationComponent,








  ],
  imports: [
    CommonModule,

  CoursesModule,
  EmployersModule,
  JobsModule,
  UseradminRoutingModule,
  CandidatesModule,
  PackagesModule,


  MembershipsModule,
  
    MaterialModule,
    CommonModule,
    FormsModule,
    RouterLink,
NgxSpinnerModule,
    ReactiveFormsModule,
    CoursesPipe,
    MaterialModule



  ],

})
export class UseradminModule { }
