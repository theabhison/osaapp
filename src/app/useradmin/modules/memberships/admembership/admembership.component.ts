import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MembershipService } from '../../../services/membership.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-admembership',
  standalone: false,
  templateUrl: './admembership.component.html',
  styleUrl: './admembership.component.scss'
})
export class AdmembershipComponent implements OnInit {
  membershipForm!: FormGroup;

  constructor(private fb: FormBuilder, private membership:MembershipService, private toast:ToastrService) {}

  ngOnInit(): void {
    this.membershipForm = this.fb.group({
      name: ['Gold Membership', Validators.required],
      tag: ['Recruiter Lite 3.7x', Validators.required],
      price: [4999, [Validators.required, Validators.min(0)]],
      currency: ['INR', Validators.required],
      validity: ['12 Months', Validators.required],
      color: ['success'],
      tagColor: ['success'],
      description: ['Ideal for professionals seeking comprehensive growth.', Validators.required],
      features: this.fb.array([
        'Access to all premium courses',
        '1-on-1 mentorship sessions',
        'Exclusive webinars',
        'Certification upon completion',
        'Early access to new courses',
        'Find qualified candidates faster with 20+ advanced search filters',
        'Get more responses with 30 InMail credits per month',
        'Save time with daily candidate recommendations & search alerts'
      ].map(feature => this.fb.control(feature, Validators.required)))
    });
  }

  get features(): FormArray {
    return this.membershipForm.get('features') as FormArray;
  }

  addFeature() {
    this.features.push(this.fb.control('', Validators.required));
  }

  removeFeature(index: number) {
    this.features.removeAt(index);
  }

  onSubmit(): void {
    if (this.membershipForm.valid) {
      console.log('Form Submitted:', this.membershipForm.value);
      this.membership.postMembership(this.membershipForm.value).subscribe({
        next:(data:any)=>{
          console.log(data);
          this.toast.success("Membership data submitted successfully!")
        }
      })

    } else {
      this.toast.error("Please fill all required fields.")
     
    }
  }
}
