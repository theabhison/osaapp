import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddjobComponent } from './addjob/addjob.component';
import { ViewjobsComponent } from './viewjobs/viewjobs.component';

const routes: Routes = [

      {
        path:'addjob',
        component:AddjobComponent
      },
      {
        path:'viewjob',
        component:ViewjobsComponent
      }

  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JobsRoutingModule { }
