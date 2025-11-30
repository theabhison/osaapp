import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdmembershipComponent } from './admembership/admembership.component';
import { ViewmembershipComponent } from './viewmembership/viewmembership.component';

const routes: Routes = [
  {
    path:'addmembership',
    component:AdmembershipComponent
  },
  {
    path:'viewmembership',
    component:ViewmembershipComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MembershipsRoutingModule { }
