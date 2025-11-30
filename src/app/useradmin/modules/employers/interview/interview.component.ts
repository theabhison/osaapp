import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-interview',
  standalone: false,
  templateUrl: './interview.component.html',
  styleUrl: './interview.component.scss',
})
export class InterviewComponent {
  scorecard: number = 0;
  firstscore:number=0;
  secondscore: number = 0;
  threescore: number = 0;
  fourscore: number = 0;
  offerLetterReleased = false;
  applicantName = 'John Doe';
  disableAll = false;


  private _formBuilder = inject(FormBuilder);

  firstFormGroup = this._formBuilder.group({
    firstCtrl: ['', Validators.required],
    status: ['', Validators.required],
  });
  secondFormGroup = this._formBuilder.group({
    secondCtrl: ['', Validators.required],
    status: ['', Validators.required],
  });
  threeFormGroup = this._formBuilder.group({
    threeCtrl: ['', Validators.required],
    status: ['', Validators.required],
  });
  fourFormGroup = this._formBuilder.group({
    fourCtrl: ['', Validators.required],
    status: ['', Validators.required],
  });
  isLinear = true;
  rejectvalue: string = 'reject';
  passedvalue: string = 'passed';

  addSorce(): number {
    const selectstatus = this.firstFormGroup.get('status')?.value;

    if (this.firstFormGroup.valid) {
      if (selectstatus == 'reject') {
        if (this.scorecard > 0) {
          this.scorecard = this.scorecard - 25;
        } else {
          this.scorecard = 0;
        }
      } else {
        if (this.scorecard == 0) {
          this.firstscore= this.firstscore+25;
          this.scorecard = this.scorecard + 25;
        }
      }
    }

    console.log(this.firstFormGroup.value);
    return this.scorecard;
  }

  technicalscore(){


    const selectstatus = this.secondFormGroup.get('status')?.value;
    if (this.secondFormGroup.valid) {
     if(selectstatus =='passed'){
        if(this.secondscore ==0){
          this.scorecard = this.scorecard +25;
          this.secondscore= this.secondscore+25;
        }

     }else{
      if(this.scorecard >25){
        this.secondscore = this.secondscore;

      }
     }
    }

    console.log(this.secondFormGroup.value);

  }


  practicalScore(){
    const selectstatus = this.threeFormGroup.get('status')?.value;
    if (this.threeFormGroup.valid) {
     if(selectstatus =='passed'){
        if(this.threescore ==0){
          this.scorecard = this.scorecard +25;
          this.threescore= this.threescore+25;
        }

     }else{
      if(this.scorecard >50){
        this.threescore = this.threescore;

      }
    }

    console.log(this.threeFormGroup.value);

  }

}

  hrScorce(){

    const selectstatus = this.fourFormGroup.get('status')?.value;
    if (this.fourFormGroup.valid) {
     if(selectstatus =='passed'){
        if(this.fourscore ==0){
          this.scorecard = this.scorecard +25;
          this.fourscore= this.fourscore+25;
          this.offerLetterReleased = true;
        }

     }else{
      if(this.scorecard >75){
        this.fourscore = this.fourscore;
        this.disableAll = true;

      }
    }

    }

    console.log(this.fourFormGroup.value);

  }
}
