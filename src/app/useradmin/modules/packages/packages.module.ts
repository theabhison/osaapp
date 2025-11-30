import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PackagesRoutingModule } from './packages-routing.module';
import { AddpackagesComponent } from './addpackages/addpackages.component';
import { MaterialModule } from '../../../material/material.module';
import { ViewpackagesComponent } from './viewpackages/viewpackages.component';
import { EditpackageComponent } from './editpackage/editpackage.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PackagePipe } from '../../pipes/package.pipe';


@NgModule({
  declarations: [
    AddpackagesComponent,
    ViewpackagesComponent,
    EditpackageComponent
  ],
  imports: [
    CommonModule,
    MaterialModule,
    FormsModule,
    PackagePipe,
    ReactiveFormsModule,
    PackagesRoutingModule,
]
})
export class PackagesModule { }
