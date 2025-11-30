import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PackageService } from '../../../../services/package.service';
import { ToastrService } from 'ngx-toastr';
import { take } from 'rxjs';

@Component({
  selector: 'app-addpackages',
  standalone: false,
  templateUrl: './addpackages.component.html',
  styleUrl: './addpackages.component.scss'
})
export class AddpackagesComponent  implements OnInit{

  packageForm!: FormGroup;
  isSubmitted = false;

  packageCategories: string[] = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];

  constructor(private router:Router,private packagesService: PackageService, private fb: FormBuilder,private toastMsg: ToastrService
  ) {

  }
  ngOnInit(): void {
    this.packageForm = this.fb.group({
      courseName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      category: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      price: ['', [Validators.required, Validators.min(1), Validators.max(100000), Validators.pattern('^[0-9]*$')]],
      offerPrice:['', [Validators.required, Validators.min(1), Validators.max(100000), Validators.pattern('^[0-9]*$')]],
      duration: ['', [Validators.required, Validators.pattern('^[0-9]+( (days|weeks|months|years))?$')]],
      name: ['', Validators.required],
      packageType: ['', Validators.required],
      title: ['', Validators.required],
      benefits: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(200)]],
      chat: ['', Validators.required],
      messages: ['', Validators.required],
      renewal: ['', Validators.required],
      validity: ['', Validators.required],
      serviceCharges: ['', Validators.required],
      resumeView: ['', Validators.required],
      isActive: [false, [Validators.requiredTrue]],
    });
  }

  onSubmit() {
    if (this.packageForm.invalid) {
      this.toastMsg.error('Form is invalid');
      return;
    }

    const addPackage = this.packageForm.value;

    this.packagesService.addPackages(addPackage).pipe(take(1)).subscribe({
      next: (res) => {
        this.isSubmitted = true;
        console.log('Package added successfully:', res);

        this.toastMsg.success('Package added successfully ! Redirecting in a moment...', 'Success ♥️');

        setTimeout(() => {
          this.router.navigate(['useradmin/mainpanel/packages/view-package']);
        }, 2000);
      },
      error: (err) => {
        this.toastMsg.error('Error adding package:', err);
      }
    });

    console.log('Form Submitted:', this.packageForm.value);
  }

  resetForm() {
    this.packageForm.reset();
  }
}



