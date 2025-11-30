import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UpdateCandidateRoutingModule } from './update-candidate-routing.module';
import { AddcandiatesComponent } from './addcandiates/addcandiates.component';
import { MaterialModule } from '../../../material/material.module';


@NgModule({
  declarations: [
    AddcandiatesComponent
  ],
  imports: [
    CommonModule,
    UpdateCandidateRoutingModule,
    MaterialModule
  ]
})
export class UpdateCandidateModule { }
