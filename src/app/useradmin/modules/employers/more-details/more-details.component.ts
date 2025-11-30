import { ChangeDetectionStrategy, Component, OnChanges, OnInit, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployerService } from '../../../services/employer.service';
import { ToastrService } from 'ngx-toastr';
import { MatSnackBar } from '@angular/material/snack-bar';
interface Company {
  companyName: string;
  designation: string;
  startDate: string;
  endDate: string;
  description: string;
}

@Component({
  selector: 'app-more-details',
  standalone: false,
  templateUrl: './more-details.component.html',
  styleUrl: './more-details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MoreDetailsComponent implements OnInit {
  step = signal(0);
  previousCompaniesForm!: FormGroup;
  empolyerFrm!: FormGroup;
  aboutCompany!: FormGroup;
  options: any[] = [
    { value: 'IT', name: 'IT' },
    { value: 'Manufacturing', name: 'Manufacturing' },
    { value: 'Healthcare', name: 'Healthcare' },
  ];
  companies1: any[] = [
    { value: 'private', name: 'private' },
    { value: 'Ngo', name: 'NGO' },
    { value: 'public', name: 'Public' },
  ];

  companyDetails: any;
  courseId: any;
  course: any;

  packageDetailsForm!: FormGroup;


  professionalDetailsForm!: FormGroup;
  hiredDetailsForm!: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private employer: EmployerService,
    private fb: FormBuilder,
    private router: Router,
    private toaster: ToastrService,
    private snackBar: MatSnackBar
  ) {
       this.ngOnInit();
  }

  ngOnInit(): void {


    this.initForms();
    this.route.paramMap.subscribe((params) => {
      this.courseId = params.get('id');
      if (this.courseId) {
        // this.loadCourseDetails(this.courseId);
        this.loadAllData(this.courseId);
        this.addFounder();
        this.addCoFounder();
        this.addVP();
        this.addCTO();


      }
    });



    this.addCompany();
  }




  addPackage() {
    const packageGroup = this.fb.group({
      packageType: ['', Validators.required],
      packagePrice: ['', Validators.required]
    });

  }

  loadAllData(id: any): void {
    this.employer.getEmployerById(id).subscribe({
      next: (data) => {
        this.course = data;
        this.patchFormsWithData(data); // Patch all forms with loaded data
      },
      error: (error) => {
        console.error(`Error loading course with ID ${id}:`, error);
        this.toaster.error(`Error loading data. Please check console.`);
      },
    });
  }
  patchFormsWithData(data: any): void {
    if (data) {
      this.professionalDetailsForm.patchValue(data.professionalDetails);
      this.packageDetailsForm.patchValue(data.packageDetails);
      this.hiredDetailsForm.patchValue(data.hireDetails);
      this.empolyerFrm.patchValue(data);
      // Patch other form arrays as needed
    }
  }

  initForms(): void {

    this.hiredDetailsForm = this.fb.group({
      total_candidates: ['', Validators.required],
      experience_Level: this.fb.array([this.createExperienceLevelFormGroup()]),
      candidates_details: this.fb.array([this.createCandidatesDetailsFormGroup()]),
      sendtenure: this.fb.array([this.createSendTenureFormGroup()]),
      startDate: [''],
      endDate: ['']
    });




    
    this.packageDetailsForm = this.fb.group({

      package_name: ['', Validators.required],
      package_start_date: ['', [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())]],
      package_end_date: ['', [Validators.required, Validators.min(1900)]],
      is_expired: [false],
      send_weekly_mail_remainder: [false],

    });
    this.addPackage();
    this.previousCompaniesForm = this.fb.group({
      companies: this.fb.array([])
    });

    this.empolyerFrm = this.fb.group({
      employername: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmpassword: ['', Validators.required],
      industryType: ['', Validators.required],
      companyType: ['', Validators.required],
      address: ['', Validators.required],
      country: ['', Validators.required],
      state: ['', Validators.required],
      city: ['', Validators.required],
      pinCode: ['', Validators.required],
      contactNumber: ['', Validators.required],
      contactPerson: ['', Validators.required],
      termsAndConditions: [false, Validators.requiredTrue],
      professionalDetails: ['',this.fb.array([])],
      packageDetails:['', this.fb.array([])],
      hireDetails:[ '',this.fb.array([])],
    });

     this.professionalDetailsForm = this.fb.group({
      gstNumber: ['', Validators.required],
      employeeCount: ['', [Validators.required, Validators.min(1)]],
      companyType: ['', Validators.required],
      industry: ['', Validators.required],
      proprietor: this.fb.group({
        name: [''],
        email: ['']
      }),
      is_founder: [false],
      founder_details: this.fb.array([]),
      is_co_founder: [false],
      co_founder_details: this.fb.array([]),
      Isvp: [false],
      vp_details: this.fb.array([]),
      is_cto: [false],
      ctodetails: this.fb.array([]),
      directors: this.fb.array([]),
      hrDetails: this.fb.group({
        name: [''],
        department: ['']
      }),
      establishedYear: ['', [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())]]
    });

  }

  get directors(): FormArray {
    return this.professionalDetailsForm.get('directors') as FormArray;
  }

  addDirector(): void {
    this.directors.push(this.fb.group({
      name: [''],
      email: ['']
    }));
  }

  removeDirector(index: number): void {
    this.directors.removeAt(index);
  }

  get founder_details(): FormArray {
    return this.professionalDetailsForm.get('founder_details') as FormArray;
  }

  addFounder(): void {
    this.founder_details.push(this.fb.group({
      name: [''],
      email: [''],
      password: [''],
      status: [''],
      joining_Date: [''],
      endDate: ['']
    }));
  }

  removeFounder(index: number): void {
    this.founder_details.removeAt(index);
  }

  get co_founder_details(): FormArray {
    return this.professionalDetailsForm.get('co_founder_details') as FormArray;
  }

  addCoFounder(): void {
    this.co_founder_details.push(this.fb.group({
      name: [''],
      email: [''],
      password: [''],
      status: [''],
      joining_Date: [''],
      endDate: ['']
    }));
  }

  removeCoFounder(index: number): void {
    this.co_founder_details.removeAt(index);
  }

  get vp_details(): FormArray {
    return this.professionalDetailsForm.get('vp_details') as FormArray;
  }

  addVP(): void {
    this.vp_details.push(this.fb.group({
      name: [''],
      email: [''],
      password: [''],
      status: [''],
      joining_Date: [''],
      endDate: ['']
    }));
  }

  removeVP(index: number): void {
    this.vp_details.removeAt(index);
  }

  get cto_details(): FormArray {
    return this.professionalDetailsForm.get('ctodetails') as FormArray;
  }

  addCTO(): void {
    this.cto_details.push(this.fb.group({
      name: [''],
      email: [''],
      password: [''],
      status: [''],
      joining_Date: [''],
      endDate: ['']
    }));
  }

  removeCTO(index: number): void {
    this.cto_details.removeAt(index);
  }

  get professionalDetails(): FormArray {
    return this.empolyerFrm.get('professionalDetails') as FormArray;
  }

  addProfessionalDetail(): void {
    this.professionalDetails.push(this.fb.group({
      profession: ['', Validators.required],
      experience: ['', Validators.required],
      skills: [''],
    }));
  }

  removeProfessionalDetail(index: number): void {
    this.professionalDetails.removeAt(index);
  }

  onSubmit(): void {
   console.log(this.professionalDetailsForm.value);
    if (this.empolyerFrm.valid || this.professionalDetailsForm.valid) {

      const newAboutCompanyData = this.professionalDetailsForm.value;
      this.employer
        .addAboutCompanyDetails(this.courseId, newAboutCompanyData)
        .subscribe(
          (response) => {
            console.log('About company details added:', response);
            this.toaster.success("Employer Details Saved!");
            this.nextStep();

          },
          (error) => {
            console.error('Error adding about company details:', error);
          }
        );





    } else {
      console.log('Form is invalid');
      this.empolyerFrm.markAllAsTouched();
      this.professionalDetailsForm.markAllAsTouched();
      this.toaster.error("Please fill all required fields");
    }
  }

  onSubmit1(): void {
    if (this.packageDetailsForm.valid) {
      console.log(this.packageDetailsForm.value);







      const newAboutCompanyData = this.packageDetailsForm.value;
      this.employer
        .addpackageDetails(this.courseId, newAboutCompanyData)
        .subscribe(
          (response) => {
            console.log('About company details added:', response);
            this.toaster.success("Package Details Saved!");
            this.nextStep();

          },
          (error) => {
            console.error('Error adding about company details:', error);
          }
        );
      if (this.packageDetailsForm.value.send_weekly_mail_remainder) {
        this.snackBar.open('Weekly mail reminder has been set.', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom'
        });
      }
    } else {
      this.packageDetailsForm.markAllAsTouched();
      this.toaster.error("Please fill all required fields");
    }
  }

  onSubmit3(event:any): void {
    const empolyerFrmValue = this.empolyerFrm.value;
    empolyerFrmValue.hireDetails = [event];
    this.toaster.success("Hire Details Saved!");
  }




  onSubmitAboutCompany() {
    if (this.aboutCompany.valid) {
      const newAboutCompanyData = this.aboutCompany.value;
      this.employer
        .addAboutCompanyDetails(this.courseId, newAboutCompanyData)
        .subscribe(
          (response) => {
            console.log('About company details added:', response);
            this.toaster.info("Company details Added !!");
            this.nextStep();
            this.aboutCompany.reset();
          },
          (error) => {
            console.error('Error adding about company details:', error);
          }
        );
    } else {
      console.log('Form is invalid');
      this.toaster.warning('Please add company details before submit.');
    }
  }

  get companiesFormArray(): FormArray {
    return this.previousCompaniesForm.get('companies') as FormArray;
  }

  addCompany(): void {
    this.companiesFormArray.push(this.fb.group({
      companyName: ['', Validators.required],
      designation: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      description: ['', Validators.required]
    }));
  }

  removePreviousCompany(index: number): void {
    this.companiesFormArray.removeAt(index);
  }

  submitPreviousCompanies(): void {
    if (this.previousCompaniesForm.valid) {
      this.employer.addPreviousCompaniesDetails(this.courseId, this.companiesFormArray.value.companies).subscribe({
        next: (response) => {
          console.log('Previous companies details added:', response);
          this.nextStep();
          this.toaster.success('previous Company added !!');
          this.router.navigate(['useradmin/mainpanel/employers/view-employer']);
        },
        error: (error) => {
          console.error('Error adding previous companies details:', error);
        },
      });
    } else {
      this.toaster.warning('Please fill in all company details.');
    }
  }

  setStep(index: number) {
    this.step.set(index);
  }

  nextStep() {
    this.step.update((i) => i + 1);
    this.toaster.info("Your are in Next page");
  }

  prevStep() {
    this.step.update((i) => i - 1);
    this.toaster.warning(" Your are in previous page");
  }

  onCancel(): void {
    console.log('cancel');
  }

  createExperienceLevelFormGroup(): FormGroup {
    return this.fb.group({
      level: ['', Validators.required],
      isActive: [false],
      months: this.fb.group({
        value: ['']
      }),
      years: this.fb.group({
        value: ['']
      })
    });
  }

  createCandidatesDetailsFormGroup(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
      offer_letters_generated: this.fb.array([this.createOfferLettersGeneratedFormGroup()]),
    });
  }

  createOfferLettersGeneratedFormGroup(): FormGroup {
    return this.fb.group({
      Generated_Date: [''],
      probession_Period: this.fb.group({
        value: [''],
        joining_Date: [''],
        designation: [''],
      }),
      notice_period: this.fb.group({
        value: [''],
        salary: [''],
        location: [''],
        status: this.fb.group({
          value: [''],
        }),
      }),
    });
  }

  getOfferLettersGeneratedFormArray(candidateIndex: number): FormArray {
    return this.candidatesDetailsFormArray.at(candidateIndex).get('offer_letters_generated') as FormArray;
  }



  createSendTenureFormGroup(): FormGroup {
    return this.fb.group({
      type: ['']
    });
  }

  get experienceLevelFormArray(): FormArray {
    return this.hiredDetailsForm.get('experience_Level') as FormArray;
  }

  get candidatesDetailsFormArray(): FormArray {
    return this.hiredDetailsForm.get('candidates_details') as FormArray;
  }

  get sendTenureFormArray(): FormArray {
    return this.hiredDetailsForm.get('sendtenure') as FormArray;
  }

  addExperienceLevel() {
    this.experienceLevelFormArray.push(this.createExperienceLevelFormGroup());
  }

  addCandidatesDetails() {
    this.candidatesDetailsFormArray.push(this.createCandidatesDetailsFormGroup());
  }

  addSendTenure() {
    this.sendTenureFormArray.push(this.createSendTenureFormGroup());
  }

  addOfferLettersGenerated(candidateIndex: number): void {
    this.getOfferLettersGeneratedFormArray(candidateIndex).push(this.createOfferLettersGeneratedFormGroup());
  }




  onSubmit2() {
    if (this.hiredDetailsForm.valid) {
      console.log(this.hiredDetailsForm.value);
      const newAboutCompanyData = this.hiredDetailsForm.value;
      this.employer
        .addHireDetails(this.courseId, newAboutCompanyData)
        .subscribe(
          (response) => {
            console.log('About company details added:', response);
            this.toaster.success("Hired Details Saved!");
            this.router.navigate(['useradmin/mainpanel/employers/view-employer']);


          },
          (error) => {
            console.error('Error adding about company details:', error);
          }
        );
    } else {
      console.log('Form is invalid');
      this.toaster.error("Please fill all required fields");
    }
  }
}
