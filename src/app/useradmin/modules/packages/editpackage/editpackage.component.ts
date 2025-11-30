import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { PackageService } from '../../../../services/package.service';
import { ToastrService } from 'ngx-toastr';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-editpackage',
  standalone: false,
  templateUrl: './editpackage.component.html',
  styleUrl: './editpackage.component.scss'
})
export class EditpackageComponent implements OnInit {
  isSubmitted: boolean = false;
  packageForm!: FormGroup;

  constructor(
    private packageS: PackageService,
    private toastr: ToastrService,
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<EditpackageComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.packageForm = this.fb.group({
      id: [this.data?.id || ''],
      name: [this.data?.name || '', [Validators.required, Validators.minLength(3)]],
      packageType: [this.data?.packageType || '', Validators.required],
      title: [this.data?.title || '', Validators.required],
      benefits: [this.data?.benefits || '', [Validators.required, Validators.minLength(10)]],
      courseName: [this.data?.courseName || '', [Validators.required, Validators.minLength(3)]],
      category: [this.data?.category || '', Validators.required],
      description: [this.data?.description || '', [Validators.required, Validators.minLength(10)]],
      duration: [this.data?.duration || '', Validators.required],
      validity: [this.data?.validity || '', Validators.required],
      price: [this.data?.price || 0, [Validators.required, Validators.min(0)]],
      offerPrice: [this.data?.offerPrice || 0, [Validators.required, Validators.min(0)]],
      serviceCharges: [this.data?.serviceCharges || 0, [Validators.required, Validators.min(0)]],
      resumeView: [this.data?.resumeView || 0, [Validators.required, Validators.min(0)]],
      messages: [this.data?.messages || 0, [Validators.required, Validators.min(0)]],
      chat: [this.data?.chat || '', Validators.required],
      renewal: [this.data?.renewal ?? false, Validators.required],
      isActive: new FormControl(false, [Validators.requiredTrue]),
    });
  }

  onSave(): void {
    if (this.packageForm.invalid) {
      this.packageForm.markAllAsTouched();
      this.toastr.error('Please fill all required fields correctly.', 'Error');
      return;
    }
    const updatePackageData = this.packageForm.value;
    this.isSubmitted = true;
    this.packageS.updatePackage(updatePackageData.id, updatePackageData).subscribe({
      next: () => {
        setTimeout(() => {
          this.toastr.success('Package updated successfully!', 'Success');
          this.isSubmitted = false;
          this.dialogRef.close(true);
        }, 3000);
      },
      error: (error) => {
        console.error('Error updating package:', error);
        this.toastr.error('Failed to update package. Please try again.', 'Error');
        this.isSubmitted = false;
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
