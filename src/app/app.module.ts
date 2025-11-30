import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FilterComponent } from './common/filter/filter.component';
import { FooterComponent } from './common/footer/footer.component';
import { HeaderComponent } from './common/header/header.component';
import { NavbarComponent } from './common/navbar/navbar.component';
import { BlogComponent } from './components/blog/blog.component';

import { HomeComponent } from './components/home/home.component';
import { JobsComponent } from './components/jobs/jobs.component';
import { PagenotfoundComponent } from './components/pagenotfound/pagenotfound.component';
import { PlacementsComponent } from './components/placements/placements.component';
import { RegisterEmployerComponent } from './components/register-employer/register-employer.component';
import { TellAFriendComponent } from './components/tell-a-friend/tell-a-friend.component';
import { ApplyJobComponent } from './dashboard/apply-job/apply-job.component';
import { InboxComponent } from './dashboard/inbox/inbox.component';
import { MessagesComponent } from './dashboard/messages/messages.component';
import { NotificationComponent } from './dashboard/notification/notification.component';
import { ProfilesComponent } from './dashboard/profiles/profiles.component';
import { ResumesComponent } from './dashboard/resumes/resumes.component';
import { SaveJobsComponent } from './dashboard/save-jobs/save-jobs.component';
import { StarDatingComponent } from './dashboard/star-dating/star-dating.component';
import { SignupComponent } from './signup/signup.component';
import { SignInComponent } from './sign-in/sign-in.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MaterialModule } from './material/material.module';
import { provideHttpClient } from '@angular/common/http';
import {  FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { UseradminModule } from './useradmin/useradmin.module';
import { provideNativeDateAdapter } from '@angular/material/core';
import { CoursesModule } from './useradmin/modules/courses/courses.module';
import { LayoutComponent } from './layout/layout.component';
import { EmployersModule } from './useradmin/modules/employers/employers.module';
import { provideToastr, ToastrModule } from 'ngx-toastr';
import { JobsModule } from './useradmin/modules/jobs/jobs.module';
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { NgxSpinnerModule } from "ngx-spinner";
import { CommonModule } from '@angular/common';
import { CardsComponent } from './components/cards/cards.component';
import { SwaperComponent } from './components/swaper/swaper.component';
import { MembershipcardComponent } from './components/membershipcard/membershipcard.component';
import { UserlistComponent } from './components/userlist/userlist.component';
import { UserformComponent } from './components/userform/userform.component';
import { AboutComponent } from './components/about/about.component';
import { LogosliderComponent } from './components/logoslider/logoslider.component';
import { NotificationboardComponent } from './components/notificationboard/notificationboard.component';
import { PackagesComponent } from './components/packages/packages.component';
import { PrifileComponent } from './components/prifile/prifile.component';
import { ProfileditComponent } from './components/profiledit/profiledit.component';
import { ContactusComponent } from './contactus/contactus.component';
import { CoursedialogboxComponent } from './coursedialogbox/coursedialogbox.component';
import { DashboardModule } from './dashboard/dashboard.module';
import { PersonalRoundComponent } from './createtest/personal-round/personal-round.component';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { CarouselComponent } from './components/carousel/carousel.component';
import { IndustryComponent } from './components/industry/industry.component';
import { IndustriesModule } from './components/industries/industries.module';
import { AboutpageComponent } from './components/aboutpage/aboutpage.component';
import { AchiversComponent } from './components/achivers/achivers.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { PaymentComponent } from './components/packages/payment/payment.component';
import { FormpaymentComponent } from './components/packages/formpayment/formpayment.component';
import { SoftwarecourseModule } from './softwarecourse/softwarecourse.module';
import { InstructorComponent } from './components/instructor/instructor.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { HeroComponent } from './components/hero/hero.component';
import { MembershiplanComponent } from './components/packages/membershiplan/membershiplan.component';
import { CareerComponent } from './components/career/career.component';
import { TrainingalleryComponent } from './components/trainingallery/trainingallery.component';
import { EarlyBirdBannerComponent } from './early-bird-banner/early-bird-banner.component';
import { EmailBannerComponent } from './email-banner/email-banner.component';



@NgModule({
  declarations: [
    AppComponent,
    FilterComponent,
    FooterComponent,
    HeaderComponent,
    NavbarComponent,
    BlogComponent,



    HomeComponent,
    JobsComponent,

    PagenotfoundComponent,
    PlacementsComponent,
    RegisterEmployerComponent,
    TellAFriendComponent,


    ApplyJobComponent,
    InboxComponent,
    MessagesComponent,
    NotificationComponent,
    ProfilesComponent,
    ResumesComponent,
    SaveJobsComponent,
    StarDatingComponent,
    SignupComponent,
    SignInComponent,
    LayoutComponent,
    CardsComponent,
    SwaperComponent,
    MembershipcardComponent,
    UserlistComponent,
    UserformComponent,
    AboutComponent,
    LogosliderComponent,
    NotificationboardComponent,
    PackagesComponent,
    PrifileComponent,
    ProfileditComponent,
    ContactusComponent,
    CoursedialogboxComponent,
    PersonalRoundComponent,
    CarouselComponent,
    IndustryComponent,
    AboutpageComponent,
    AchiversComponent,
    SearchBarComponent,
    PaymentComponent,
    FormpaymentComponent,
    GalleryComponent,
    HeroComponent,
    MembershiplanComponent,
    CareerComponent,
    TrainingalleryComponent,
    EarlyBirdBannerComponent,
    EmailBannerComponent,



  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MaterialModule,
    CoursesModule,
    EmployersModule,
    JobsModule,
    ReactiveFormsModule,
    RouterModule,
    FormsModule,
    CommonModule,
    DashboardModule,
    UseradminModule,
    BrowserAnimationsModule,
    NgxSpinnerModule,
    IndustriesModule,
    NgxMaterialTimepickerModule,
    ToastrModule.forRoot({
        timeOut: 3000,
        positionClass: 'toast-top-right',
        preventDuplicates: true,
    }),
    InstructorComponent,
    

],
  providers: [
    provideAnimationsAsync(),
    provideHttpClient(),
    provideNativeDateAdapter(),
    provideAnimationsAsync(), // required animations providers
    provideToastr(),




  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
