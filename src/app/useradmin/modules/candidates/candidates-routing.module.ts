import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddcandiateComponent } from './addcandiate/addcandiate.component';
import { EditcandidateComponent } from './editcandidate/editcandidate.component';
import { DeletecandidateComponent } from './deletecandidate/deletecandidate.component';
import { ViewcandidateComponent } from './viewcandidate/viewcandidate.component';
import { ViewPremiumCandiatesComponent } from './view-premium-candiates/view-premium-candiates.component';
import { InitiatedInterviewComponent } from './initiated-interview/initiated-interview.component';
import { AddpremiumComponent } from '../../components/addpremium/addpremium.component';
import { AddPremiumCanditatesComponent } from './add-premium-canditates/add-premium-canditates.component';

const routes: Routes = [
  {
    path: '',

    children: [
      { path: 'add-candidate', component: AddcandiateComponent },
      { path: 'edit-candidate', component: EditcandidateComponent },
      { path: 'delete-candidate', component: DeletecandidateComponent },
      { path: 'view-candidate', component: ViewcandidateComponent },
      { path: 'add-premium-candidate', component: AddPremiumCanditatesComponent },
      { path: 'view-premium-candidate', component: ViewPremiumCandiatesComponent },
      { path: 'intervied/:id', component: InitiatedInterviewComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CandidatesRoutingModule { }
