import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CandidatesRoutingModule } from './candidates-routing.module';
import { AddPremiumCanditatesComponent } from './add-premium-canditates/add-premium-canditates.component';
import { AddcandiateComponent } from './addcandiate/addcandiate.component';
import { DeletecandidateComponent } from './deletecandidate/deletecandidate.component';
import { EditDialogComponent } from './edit-dialog/edit-dialog.component';
import { EditcandidateComponent } from './editcandidate/editcandidate.component';
import { InitiatedInterviewComponent } from './initiated-interview/initiated-interview.component';
import { ViewPremiumCandiatesComponent } from './view-premium-candiates/view-premium-candiates.component';
import { ViewcandidateComponent } from './viewcandidate/viewcandidate.component';
import { MaterialModule } from '../../../material/material.module';
import { CandidatePipe } from '../../pipes/candidate.pipe';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';


@NgModule({
  declarations: [
    AddPremiumCanditatesComponent,
    AddcandiateComponent,
    DeletecandidateComponent,
    EditDialogComponent,
    EditcandidateComponent,
    InitiatedInterviewComponent,
    ViewPremiumCandiatesComponent,
    ViewcandidateComponent


  ],
  imports: [
    CommonModule,
    CandidatesRoutingModule,
    NgxMaterialTimepickerModule,
    MaterialModule,
    CommonModule,
    CandidatePipe,
    FormsModule,
    ReactiveFormsModule
]
})
export class CandidatesModule { }
