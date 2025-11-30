import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

import { MatDialog } from '@angular/material/dialog';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { interval, Subscription, take } from 'rxjs';
import { TestQuestionService } from '../../../../services/test-question.service';
import { MatStepper } from '@angular/material/stepper';
import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { AddpremiumService } from '../../../services/addpremium.service';
import { SelectedInterviewService } from '../../../services/selected-interview.service';

interface QuestionAnswer {
  question: string;
  answer: string;
}

interface SelectedInterview{
  personalQuestion:any;
  technicalQuestion:any;
  practicalQuestion:any,
  hrquestion:any
}
@Component({
  selector: 'app-createtest',
  standalone: false,
  templateUrl: './createtest.component.html',
  styleUrl: './createtest.component.scss',
})
export class CreatetestComponent implements OnInit {

  selectedInterview:SelectedInterview={
    personalQuestion: {},
    technicalQuestion:{} ,
    practicalQuestion: {},
    hrquestion:{}
  }
  markAs:number=0;
  isLinear = false;
  showscore:boolean=false;
  showStart:boolean = false;
  timeset:boolean=false;
  data:any;
  score: number = -1;
  percentage: number = 0;
  score0: number = 0;
  percentage0: number = 0;
  score1: number = 0;
  percentage1: number = 0;
  objectiveScore: number = -1;
  objectivePercentage: number = 0;
  descriptiveScore: number = -1;
  descriptivePercentage: number = 0;
  totalScore: number = 0;
  totalPossibleScore: number = 0;
  textshow: boolean = false;
  firstForm!: FormGroup;
  secondForm!: FormGroup;
  thirdForm!: FormGroup;
  fourForm!: FormGroup;
  scorecard: number = 100;
  value = 0;
  mode: ProgressSpinnerMode = 'determinate';
  allQuestrion: any[] = [];

  objArrays: any[] = [];

  descriptArrays: any[] = [];
  practicalArrays: any[] = [];
  hrArrays: any[] = [];

  interviewData = {
    applicantName: 'John Doe',
    email: 'john.doe@example.com'

  };
  showStepper = false;
  offerJoinDate: Date = new Date(); // Date when the offer starts (use real data if available)



  formScores: number[] = [0, 0, 0, 0];
  @Input() percentage11: number = 0; // The percentage value for this button
  @Input() buttonWidth: number = 100; // Optional: Set button width
  @Input() buttonHeight: number = 30; // Optional: Set button height
  @Output() ratingSelected = new EventEmitter<number>(); // Emits the selected rating

  rating: number = 0;
  submittedAnswers: { question: string; answer: string }[] = []; // Array to store submitted answers

  showHire = true;
  onlyshow = false;
  taketest = false;

  testDuration = 60;
  interviewSections = ['Technical', 'HR', 'Aptitude'];
  rejectvalue: string = 'reject';
  passedvalue: string = 'passed';
  passScore = 1;    // Score awarded for 'passed'
  rejectScore = -0.5;
  testDetails: any;
  timeTestStart: boolean = false;


  startTest() {
    console.log('Test started!');
    // Add your test start logic here
  }

  hrFormSubmitDisabled: boolean = false;
  hrTimerSubscription: Subscription | undefined;
  hrRemainingTime: number = 100 ; // 5 minutes in seconds
  hrRemainingTime1: number = this.hrRemainingTime;
  id: string = '';
  constructor(private fb: FormBuilder, public http :TestQuestionService, private premium :AddpremiumService, private router:Router, private actRoute:ActivatedRoute,private htSelected:SelectedInterviewService) {}
  ngOnInit(): void {



    this.actRoute.paramMap.subscribe(params => {
      this.id = params.get('id') || '';
      console.log('Received ID:', this.id);
    });

    this.firstForm = this.fb.group({
      question: this.fb.array([]),

    });

    this.secondForm = this.fb.group({
      objectiveAnwser: this.fb.array([]),
      descrpitiveAnwser: this.fb.array([]),
    });

    this.thirdForm = this.fb.group({
      practicalAnswer: this.fb.array([]),
    });
    this.fourForm = this.fb.group({
      hrAnswer: this.fb.array([]),
    });

    this.populateFormArray();


  }


  goForward(stepper: MatStepper) {
    stepper.next();
  }

  goBack(stepper: MatStepper) {
    stepper.previous();
  }


  ngDoCheck(): void {
    this.value=(this.percentage0 +this.percentage1+this.percentage)/3;

  }

  get hrAnswer(): FormArray {
    return this.fourForm.get('hrAnswer') as FormArray;
  }

  get objectiveAnwser(): FormArray {
    return this.secondForm.get('objectiveAnwser') as FormArray;
  }

  get descrpitiveAnwser(): FormArray {
    return this.secondForm.get('descrpitiveAnwser') as FormArray;
  }

  get practicalAnswer(): FormArray {
    return this.thirdForm.get('practicalAnswer') as FormArray;
  }
  get question(): FormArray {
    return this.firstForm.get('question') as FormArray;
  }


    restartHrTimer(): void {
      this.hrFormSubmitDisabled = false;
      this.hrRemainingTime1 = this.hrRemainingTime;
      if (this.hrTimerSubscription) {
        this.hrTimerSubscription.unsubscribe();
      }
      this.startHrTimer();
    }


  populateFormArray() {
    const controlArray = this.secondForm.get('objectiveAnwser') as FormArray;
    this.objArrays.forEach(() => {
      controlArray.push(new FormControl('')); // Initialize with an empty string or any default value
    });

    const controlArray1 = this.secondForm.get('descrpitiveAnwser') as FormArray;
    this.descriptArrays.forEach(() => {
      controlArray1.push(new FormControl('')); // Initialize with an empty string or any default value
    });

    const controlArray2 = this.thirdForm.get('practicalAnswer') as FormArray;
    this.practicalArrays.forEach(() => {
      controlArray2.push(new FormControl('')); // Initialize with an empty string or any default value
    });

    const controlArray3 = this.fourForm.get('hrAnswer') as FormArray;
    this.hrArrays.forEach(() => {
      controlArray3.push(new FormControl('')); // Initialize with an empty string or any default value
    });
  }


  getallAnser() {

    const questionArray = this.firstForm.get('question') as FormArray;
    console.log(this.firstForm.value);
    if (this.firstForm.valid) {
      const questionAnswerPairs = this.allQuestrion.map((question, index) => ({
        question: question,
        answer: this.question.at(index).value,
      }));

      console.log(questionAnswerPairs);
      this.selectedInterview.personalQuestion= questionAnswerPairs;
      this.score = 0;

      questionArray.controls.forEach((control) => {
        const answer = control.value;
        if (answer && answer.length > 50) {
           // Adjust length as needed
           if(this.passedvalue =='passed'){
             this.score++;
             setTimeout(()=>{
              this.markAs = 1
            },1000)

           }else{
            this.score--;
           }
        }
      });



      this.percentage = (this.score / this.allQuestrion.length) * 100;





    }


  }

  getallAnser1() {
    const objectiveAnswers = this.secondForm.get('objectiveAnwser')?.value;
    const descriptiveAnswers = this.secondForm.get('descrpitiveAnwser')?.value;

    this.objArrays.forEach((question, index) => {
      this.submittedAnswers.push({
        question: question.question,
        answer:
          question.options.find(
            (option: any) => option.optionText === objectiveAnswers[index]
          )?.optionText || 'No answer selected',
      });
    });

    this.descriptArrays.forEach((question, index) => {
      this.submittedAnswers.push({
        question: question.question,
        answer: descriptiveAnswers[index] || 'No answer provided',
      });
    });
    setTimeout(()=>{
      this.markAs = 2
    },1000)

    console.log(this.submittedAnswers);
    this.selectedInterview.technicalQuestion=this.submittedAnswers;
    this.calculateObjectiveScore();
    this.calculateDescriptiveScore();
  }



  calculateObjectiveScore() {
    this.objectiveScore = 0;
    const objectiveAnswers = this.secondForm.value.objectiveAnwser;

    this.objArrays.forEach((question, index) => {
      const selectedAnswer = objectiveAnswers[index];
      const correctAnswer = question.options.find((option:any) => option.isCorrect);
      if (correctAnswer && selectedAnswer === correctAnswer.optionText) {
        this.objectiveScore++;

      }
    });

    this.objectivePercentage = (this.objectiveScore / this.objArrays.length) * 100;
  }

  calculateDescriptiveScore() {
    this.descriptiveScore = 0;
    const descriptiveAnswers = this.secondForm.value.descrpitiveAnwser;

    this.descriptArrays.forEach((_, index) => {
      const answer = descriptiveAnswers[index];
      if (answer && answer.length > 10) { // Adjust length as needed
        this.descriptiveScore++;
      }
    });

    this.descriptivePercentage = (this.descriptiveScore / this.descriptArrays.length) * 100;
  }

  getallAnser2() {
    //function for third form
    const practicalAnswers = this.thirdForm.get('practicalAnswer')?.value;

    this.practicalArrays.forEach((question, index) => {
      this.submittedAnswers.push({
        question: question.question,
        answer: practicalAnswers[index] || 'No answer provided',
      });
    });

    console.log(this.submittedAnswers);
    this.selectedInterview.practicalQuestion=this.submittedAnswers;


    this.score0 = 0;
    const practicalAnswers1 = this.thirdForm.get('practicalAnswer') as FormArray;

    practicalAnswers1.controls.forEach((control, index) => {
      const answer = control.value;
      if (answer && answer.length > 20) { // Check length greater than 20
        this.score0++;
        // Increment score for each question that meets the criteria
        setTimeout(()=>{
          this.markAs = 3
        },1000)
      }
    });

    this.percentage0 = (this.score0 / this.practicalArrays.length) * 100;
    console.log('Score:', this.score0);
    console.log('Percentage:', this.percentage0);


  }

  updateHrTimerDisplay(): string {
    const minutes = Math.floor(this.hrRemainingTime1 / 60);
    const seconds = this.hrRemainingTime1 % 60;

    return `${this.padZero(minutes)}:${this.padZero(seconds)}`;
  }

  padZero(num: number): string {
    return num < 10 ? `0${num}` : `${num}`;

  }

  getallAnser3() {
    const answers = this.fourForm.value.hrAnswer;
    const questionAnswers: QuestionAnswer[] = this.hrArrays.map((q, index) => ({
      question: q.question,
      answer: answers[index],
    }));
    console.log(questionAnswers);
    this.selectedInterview.hrquestion=questionAnswers;

    this.score1 = 0;
    const hrAnswers = this.fourForm.get('hrAnswer') as FormArray;

    hrAnswers.controls.forEach((control) => {
      const answer = control.value;
      if (answer && answer.length > 5) { // Adjust length as needed
        this.score1++;
        setTimeout(()=>{
          this.markAs = 4
        },1000)
      }
    });

    this.percentage1 = (this.score1 / this.hrArrays.length) * 100;
    console.log('Score:', this.score1);
    console.log('Percentage:', this.percentage1);

    this.hrFormSubmitDisabled = true; // Disable the button after manual submission
    if (this.hrTimerSubscription) {
      this.hrTimerSubscription.unsubscribe();
    }


    this.htSelected.postSelectedInterviewData(this.selectedInterview).subscribe({
      next(value) {
          console.log(value);
      },
    })

    setTimeout(()=>{

      this.showscore=true;
              this.timeTestStart=false;
              this.hrFormSubmitDisabled = true;
    },3000)
  }
 testStart(){
  this.timeset= true;
   setTimeout(()=>{
     this.timeTestStart= true;
     this.showStart= false;
     this.startHrTimer();

   },100)
 }

 previousBack(){
  this.showStart =false;
  this.textshow = false;
 }


  loadInterview(interviewData: any): void {


 this.textshow=true;
 this.showStart= true;

         this.testDetails= interviewData
          const sendArray = interviewData.accessibleQuestions;
          console.log(sendArray +"send");
          const obj = interviewData.objectiveQuestions;

          const descrip = interviewData.descriptiveQuestions;
          const practical = interviewData.practicalQuestions;
          const hr = interviewData.hrQuestions;

          if (Array.isArray(hr)) {
            this.hrArrays.push(...hr);
            console.log(this.hrArrays);
            hr.forEach(() => {
              this.hrAnswer.push(new FormControl());
            });
          } else if (typeof hr === 'string') {
            const objectiveArrays: string[] = obj.split(',');
            this.hrArrays.push(...objectiveArrays);
          } else {
            console.log(hr);
          }

          if (Array.isArray(practical)) {
            this.practicalArrays.push(...practical);
            console.log(this.practicalArrays);

            practical.forEach(() => {
              this.practicalAnswer.push(new FormControl());
            });
          } else if (typeof practical === 'string') {
            const objectiveArrays: string[] = obj.split(',');
            this.practicalArrays.push(...objectiveArrays);
          } else {
            console.error(
              'accessibleQuestions is not an array or string:',
              practical
            );
          }

          if (Array.isArray(descrip)) {
            this.descriptArrays.push(...descrip);
            console.log(this.descriptArrays);

            descrip.forEach(() => {
              this.descrpitiveAnwser.push(new FormControl());
            });
          } else if (typeof descrip === 'string') {
            const objectiveArrays: string[] = obj.split(',');
            this.descriptArrays.push(...objectiveArrays);
          } else {
            console.error('accessibleQuestions is not an array or string:', descrip);
          }

          if (Array.isArray(sendArray) && Array.isArray(obj)) {
            // Check if sendArray is an array
            this.allQuestrion.push(...sendArray);
            this.objArrays.push(...obj);
            // Add all elements of sendArray to allQuestrion
            console.log(this.allQuestrion);
            console.log('--------------------------');
            console.log(this.objArrays);

            sendArray.forEach(() => {
              // Iterate through sendArray to add form controls
              this.question.push(new FormControl(''));
            });
            obj.forEach(() => {
              // Iterate through sendArray to add form controls
              this.objectiveAnwser.push(new FormControl(''));
            });
          } else if (typeof sendArray === 'string' && typeof obj === 'string') {
            // If sendArray is a string, split it

            const objectiveArrays: string[] = obj.split(',');
            const questionsArray: string[] = sendArray.split(',');
            this.objArrays.push(...objectiveArrays);
            this.allQuestrion.push(...questionsArray);
            console.log(this.allQuestrion);
            console.log('----------------------');
            console.log(this.objArrays);

            objectiveArrays.forEach(() => {
              this.objectiveAnwser.push(new FormControl(''));
            });

            questionsArray.forEach(() => {
              this.question.push(new FormControl(''));
            });
          } else {
            console.error(
              'accessibleQuestions is not an array or string:',
              sendArray
            );
          }


         this.testStart();



  }



  ngOnDestroy(): void {
    if (this.hrTimerSubscription) {
      this.hrTimerSubscription.unsubscribe();
    }
  }

  startHrTimer(): void {
    this.hrTimerSubscription = interval(1000)
      .pipe(take(this.hrRemainingTime1))
      .subscribe(
        () => {
          this.hrRemainingTime1--;
          if (this.hrRemainingTime1 === 0) {
            this.getallAnser();
            this.getallAnser1();
            this.getallAnser2();
            this.getallAnser3();
            this.showscore=true;
            this.timeTestStart=false;
            this.hrFormSubmitDisabled = true;
            if (this.hrTimerSubscription) {
              this.hrTimerSubscription.unsubscribe();
            }
            // Optionally, trigger automatic submission here if needed
            // this.getallAnser3();
          }
          this.updateHrTimerDisplay(); // Call a function to format and display time if needed
        },
        null,
        () => {
          this.hrFormSubmitDisabled = true;
        }
      );
  }


  resultEdit(){

    this.timeTestStart= true;
     this.showStart= false;
  }

  sendStatus() {
    this.premium.getEmployerById(this.id).subscribe((data) => {
      console.log("Fetched Data:", data);

      // Update only interviewStatus field
      data.interviewStatus = "Selected";

      // Now update the existing employer
      this.premium.updateEmployer(this.id, data).subscribe(
        (response) => {
          console.log('Employer Updated Successfully!', response);
          this.router.navigate(['/useradmin/mainpanel/activepremium']);
        },
        (error) => {
          console.error('Error updating employer:', error);
        }
      );

    });
  }

  sendRejected() {
    this.premium.getEmployerById(this.id).subscribe((data) => {
      console.log("Fetched Data:", data);

      // Update only interviewStatus field
      data.interviewStatus = "Rejected";

      // Now update the existing employer
      this.premium.updateEmployer(this.id, data).subscribe(
        (response) => {
          console.log('Employer Updated Successfully!', response);
          this.router.navigate(['/useradmin/mainpanel/activepremium']);
        },
        (error) => {
          console.error('Error updating employer:', error);
        }
      );

    });
  }


  sendPending() {
    this.premium.getEmployerById(this.id).subscribe((data) => {
      console.log("Fetched Data:", data);

      // Update only interviewStatus field
      data.interviewStatus = "Pending";

      // Now update the existing employer
      this.premium.updateEmployer(this.id, data).subscribe(
        (response) => {
          console.log('Employer Updated Successfully!', response);
          this.router.navigate(['/useradmin/mainpanel/activepremium']);
        },
        (error) => {
          console.error('Error updating employer:', error);
        }
      );

    });
  }


}
