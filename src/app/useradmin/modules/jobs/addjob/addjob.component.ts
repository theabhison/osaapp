import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { JobService } from '../../../services/job.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addjob',
  standalone: false,
  templateUrl: './addjob.component.html',
  styleUrl: './addjob.component.scss'
})
export class AddjobComponent  implements OnInit {
  jobForm!: FormGroup;

  jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Temporary'];
  workplaceTypes = ['Remote', 'Hybrid', 'On-site'];
  experienceLevels = ['Entry level', 'Mid level', 'Senior level'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.jobForm = this.fb.group({
      title: ['', Validators.required],
      company: ['', Validators.required],
      workplace: ['', Validators.required],
      location: ['', Validators.required],
      jobType: ['', Validators.required],
      industry: ['', Validators.required],
      experienceLevel: ['', Validators.required],
      description: ['', Validators.required],
      skills: [''],
      salary: [''],
      applyUrl: ['', [Validators.required, Validators.pattern(/^(https?:\/\/)?([\w\-]+\.)+[a-z]{2,6}\/?$/i)]]
    });
  }

  onSubmit() {
    if (this.jobForm.valid) {
      console.log(this.jobForm.value);
    } else {
      this.jobForm.markAllAsTouched();
    }
  }
}

