import { Router } from '@angular/router';
import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { TestQuestionService } from '../../../../services/test-question.service';

@Component({
  selector: 'app-testassignment',
  standalone: false,
  templateUrl: './testassignment.component.html',
  styleUrl: './testassignment.component.scss'
})
export class TestassignmentComponent implements OnInit {
  interviewForm!: FormGroup;

  @Output() selectedInterview = new EventEmitter<any>();

  constructor(private fb: FormBuilder, private router:Router, private http :TestQuestionService) {}

  ngOnInit() {
    this.interviewForm = this.fb.group({
      // applicantName: ['', ],
      // email: ['',],

      // interviewLocation: ['',],
      // interviewDateTime: ['',],
      personal: [false],
      accessibleQuestions: [[],Validators.required],

      technical: [false],
      technicalFormat: [''],
      objectiveQuestions: this.fb.array([]),
      descriptiveQuestions: this.fb.array([]),
      practical: [false],
      practicalQuestions: this.fb.array([],Validators.required), // Add practical questions array
      hr: [false],
      hrQuestions: this.fb.array([],Validators.required)
    });
  }

  get objectiveQuestions(): FormArray {
    return this.interviewForm.get('objectiveQuestions') as FormArray;
  }

  getOptions(questionIndex: number): FormArray {
    return this.objectiveQuestions.at(questionIndex).get('options') as FormArray;
  }

  addQuestion() {
    this.objectiveQuestions.push(this.fb.group({
      question: [''],
      options: this.fb.array([])
    }));
  }

  addOption(questionIndex: number) {
    this.getOptions(questionIndex).push(this.fb.group({
      optionText: [''],
      isCorrect: [false]
    }));
  }

  get descriptiveQuestions(): FormArray {
    return this.interviewForm.get('descriptiveQuestions') as FormArray;
  }

  addDescriptiveQuestion() {
    this.descriptiveQuestions.push(this.fb.group({
      question: ['']
    }));
  }


  get practicalQuestions(): FormArray {
    return this.interviewForm.get('practicalQuestions') as FormArray;
  }

  addPracticalQuestion() {
    this.practicalQuestions.push(this.fb.group({
      question: ['']
    }));
  }



  get hrQuestions(): FormArray {
    return this.interviewForm.get('hrQuestions') as FormArray;
  }

  addHrQuestion() {
    this.hrQuestions.push(this.fb.group({
      question: ['1'] // Default to the first question
    }));
  }

  takeInterview() {
    console.log(this.interviewForm.value);

    this.selectedInterview.emit(this.interviewForm.value);
  }

}

