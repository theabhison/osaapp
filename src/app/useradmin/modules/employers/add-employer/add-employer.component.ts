import { Component, OnInit, signal } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { EmployerService } from '../../../services/employer.service';
import { AdminService } from '../../../services/admin.service';
import { DependentService } from '../../../services/dependent.service';

@Component({
  selector: 'app-add-employer',
  standalone: false,
  templateUrl: './add-employer.component.html',
  styleUrl: './add-employer.component.scss',
})
export class AddEmployerComponent  {
  options: any[] = [
    { value: 'IT', name: 'IT' },
    { value: 'Manufacturing', name: 'Manufacturing' },
    { value: 'Healthcare', name: 'Healthcare' },
  ];
  companies: any[] = [
    { value: 'private', name: 'private' },
    { value: 'Ngo', name: 'NGO' },
    { value: 'public', name: 'Public' },
  ];
  countries:any;


  localValue:any;
  empolyerFrm!: FormGroup;
  step = signal(0);
  employ: any;




  valueEmployer: any;
  successMsg: boolean = false;



  constructor(
    private toastr: ToastrService,
    private router: Router,
    private emplyser: EmployerService,
    private fb: FormBuilder,
    public auth: AdminService,
    private toaster:ToastrService,
    private dropDepend:DependentService
  ) {
    this.empolyerFrm = new FormGroup({
      employername:new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required]),
      confirmpassword: new FormControl('', [Validators.required]),
      industryType: new FormControl('', [Validators.required]),
      companyType: new FormControl('', [Validators.required]),
      address: new FormControl('', [Validators.required]),
      country: new FormControl('', [Validators.required]),
      state: new FormControl('', [Validators.required]),
      city: new FormControl('', [Validators.required]),
      pinCode: new FormControl('', [Validators.required]),
      contactNumber: new FormControl('', [Validators.required]),
      contactPerson: new FormControl('', [Validators.required]),
      termsAndConditions: new FormControl('', [Validators.required]),

      professionalDetails: new FormArray([]),
      packageDetails: new FormArray([]),
      hireDetails: new FormArray([]),



    });
  }

  ngOnInit(): void {

    this.countries= this.dropDepend.countries






  }

  addEmployer(){
    if(this.empolyerFrm.valid){
      const formValue = this.empolyerFrm.value;
      this.emplyser.addCompanyDetails(formValue).subscribe(
      {
        next:(res)=>{
          this.toastr.success("Employer added");
          this.router.navigate(['useradmin/mainpanel/employers/view-employer'])

        },
        error:(error)=>{
          console.log(error);
          this.toaster.error("Not Added !!")

        }
      }
      )
    }else{
      this.toaster.warning("filled details before adding...")
    }
  }
}
