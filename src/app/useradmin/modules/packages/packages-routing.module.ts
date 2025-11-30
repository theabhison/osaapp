import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddpackagesComponent } from './addpackages/addpackages.component';
import { ViewpackagesComponent } from './viewpackages/viewpackages.component';

const routes: Routes = [
  {
    path:'add-package',
    component:AddpackagesComponent
  },
  {
    path :'view-package',
    component:ViewpackagesComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PackagesRoutingModule { }
