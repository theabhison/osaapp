import { Component, Inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployerService } from '../../../services/employer.service';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-edit-employer',
  standalone: false,
  templateUrl: './edit-employer.component.html',
  styleUrl: './edit-employer.component.scss'
})
export class EditEmployerComponent implements OnInit {
  employerForm!: FormGroup;
  isSubmitting = false;
  isEditMode = false;
  terms: any;

  constructor(
    public dialogRef: MatDialogRef<EditEmployerComponent>,
    @Inject(MAT_DIALOG_DATA) public empData: any,
    private fb: FormBuilder,
    private employerService: EmployerService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.isEditMode = !!this.empData;

    this.employerForm = this.fb.group({
      id: [this.empData?.id || ''],
      email: [this.empData?.email || '', [Validators.required, Validators.email]],
      password: ['', this.isEditMode ? [] : [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', this.isEditMode ? [] : [Validators.required]],
      industryType: [this.empData?.industryType || '', Validators.required],
      companyType: [this.empData?.companyType || '', Validators.required],
      address: [this.empData?.address || '', Validators.required],
      country: [this.empData?.country || '', Validators.required],
      state: [this.empData?.state || '', Validators.required],
      city: [this.empData?.city || '', Validators.required],
      pinCode: [this.empData?.pinCode || '', [Validators.required, Validators.pattern('^[0-9]{5,6}$')]],
      contactNumber: [this.empData?.contactNumber || '', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      contactPerson: [this.empData?.contactPerson || '', Validators.required],
      terms:['', Validators.required]
    });

    if (this.isEditMode) {
      this.disablePasswordFields();
    }
  }

  disablePasswordFields(): void {
    this.employerForm.controls['password'].disable();
    this.employerForm.controls['confirmPassword'].disable();
    this.employerForm.controls['password'].updateValueAndValidity();
    this.employerForm.controls['confirmPassword'].updateValueAndValidity();
  }

  onSave(): void {
    if (this.employerForm.invalid) {
      this.toastr.error('Please fill all required fields correctly.', 'Error');
      return;
    }

    const updatedEmployerData = this.employerForm.getRawValue();

    this.isSubmitting = true;

    this.employerService.updateEmployer(updatedEmployerData.id, updatedEmployerData).subscribe({
      next: (response) => {
        console.log('Employer Updated Successfully:', response);
        this.toastr.success('Employer updated successfully!', 'Success');
        this.dialogRef.close(true);
      },
      error: (error) => {
        console.error('Error updating employer:', error);
        this.toastr.error(error?.error?.message || 'Failed to update employer. Please try again.', 'Error');
      },
      complete: () => {
        this.isSubmitting = false;
      },
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
