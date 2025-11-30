import { Component, Inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { AddpremiumService } from '../../../services/addpremium.service';

@Component({
  selector: 'app-selectpremium',
  standalone: false,
  templateUrl: './selectpremium.component.html',
  styleUrl: './selectpremium.component.scss'
})
export class SelectpremiumComponent implements OnInit {

  employerForm: FormGroup;
  employerData: any; // Change to any or a specific type if available
  constructor(private fb: FormBuilder, @Inject(AddpremiumService) public preimum: AddpremiumService) {

    this.employerForm = this.fb.group({
      id: [{ value: '', disabled: true }],
      employername: [{ value: '', disabled: true }],
      email: [{ value: '', disabled: true }],
      password: [{ value: '', disabled: true }],
      confirmpassword: [{ value: '', disabled: true }],
      industryType: [{ value: '', disabled: true }],
      companyType: [{ value: '', disabled: true }],
      address: [{ value: '', disabled: true }],
      country: [{ value: '', disabled: true }],
      state: [{ value: '', disabled: true }],
      city: [{ value: '', disabled: true }],
      pinCode: [{ value: '', disabled: true }],
      contactNumber: [{ value: '', disabled: true }],
      contactPerson: [{ value: '', disabled: true }],
      termsAndConditions: [{ value: false, disabled: true }],
      professionalDetails: this.fb.group({
        gstNumber: [{ value: '', disabled: true }],
        employeeCount: [{ value: 0, disabled: true }],
        companyType: [{ value: '', disabled: true }],
        industry: [{ value: '', disabled: true }],
        proprietor: this.fb.group({
          name: [{ value: '', disabled: true }],
          email: [{ value: '', disabled: true }]
        }),
        is_founder: [{ value: false, disabled: true }],
        founder_details: [{ value: [], disabled: true }],
        is_co_founder: [{ value: false, disabled: true }],
        co_founder_details: [{ value: [], disabled: true }],
        Isvp: [{ value: false, disabled: true }],
        vp_details: [{ value: [], disabled: true }],
        is_cto: [{ value: false, disabled: true }],
        ctodetails: [{ value: [], disabled: true }],
        directors: [{ value: [], disabled: true }],
        hrDetails: this.fb.group({
          name: [{ value: '', disabled: true }],
          department: [{ value: '', disabled: true }]
        }),
        establishedYear: [{ value: 0, disabled: true }]
      }),
      packageDetails: this.fb.group({
        package_id: [{ value: '', disabled: true }],
        package_name: [{ value: '', disabled: true }],
        package_start_date: [{ value: 0, disabled: true }],
        package_end_date: [{ value: 0, disabled: true }],
        is_expired: [{ value: false, disabled: true }],
        send_weekly_mail_remainder: [{ value: false, disabled: true }]
      }),
      hireDetails: this.fb.group({
        total_candidates: [{ value: 0, disabled: true }],
        experience_Level: this.fb.array([]),
        candidates_details: this.fb.array([]),
        sendtenure: this.fb.array([]),
        startDate: [{ value: '', disabled: true }],
        endDate: [{ value: '', disabled: true }]
      }),
      selectedPackage: [{ value: '', disabled: true }]
    });
  }

  ngOnInit(): void {
    this.fetchEmployerData();
  }

  fetchEmployerData(): void {
    this.preimum.getPremium().subscribe({
      next: (data:any) => {
        this.employerData = data;
        this.populateForm();
      },
      error: (error:any) => {
        console.error('Error fetching employer data:', error);
      }
    });
  }

  populateForm(): void {
    if (this.employerData) {
      this.employerForm.patchValue(this.employerData);

      const hireDetailsForm = this.employerForm.get('hireDetails') as FormGroup;

      // experience_Level
      const experienceLevelArray = hireDetailsForm.get('experience_Level') as FormArray;
      this.employerData.hireDetails.experience_Level.forEach((level:any) => {
        experienceLevelArray.push(this.fb.group({
          level: [{ value: level.level, disabled: true }],
          isActive: [{ value: level.isActive, disabled: true }],
          months: this.fb.group({ value: [{ value: level.months.value, disabled: true }] }),
          years: this.fb.group({ value: [{ value: level.years.value, disabled: true }] })
        }));
      });

      // candidates_details
      const candidatesDetailsArray = hireDetailsForm.get('candidates_details') as FormArray;
      this.employerData.hireDetails.candidates_details.forEach((candidate:any) => {
        const offerLettersArray = this.fb.array([]);
        candidate.offer_letters_generated.forEach((offerLetter:any) => {

        });

        candidatesDetailsArray.push(this.fb.group({
          name: [{ value: candidate.name, disabled: true }],
          offer_letters_generated: offerLettersArray
        }));
      });

      // sendtenure
      const sendtenureArray = hireDetailsForm.get('sendtenure') as FormArray;
      this.employerData.hireDetails.sendtenure.forEach((tenure:any) => {
        sendtenureArray.push(this.fb.group({
          type: [{ value: tenure.type, disabled: true }]
        }));
      });
    }
  }
}
