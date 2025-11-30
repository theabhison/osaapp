import { NgModule } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';

import { IndustriesRoutingModule } from './industries-routing.module';
import { IndustrypageComponent } from './industrypage/industrypage.component';
import { MaterialModule } from '../../material/material.module';


@NgModule({
  declarations: [
    IndustrypageComponent
  ],
  imports: [
    CommonModule,
    IndustriesRoutingModule,
    JsonPipe,
    MaterialModule
  ]
})
export class IndustriesModule { }
