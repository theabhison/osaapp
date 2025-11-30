import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, NgForm, Validators } from '@angular/forms';
import { CourseService } from '../../../services/course.service';
import { Router } from '@angular/router';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-edit-courses',
  standalone: false,
  templateUrl: './edit-courses.component.html',
  styleUrl: './edit-courses.component.scss',
})
export class EditCoursesComponent  {
  frmMainCourse: FormGroup;
  isSubmitting: boolean = false;
  isLoading :boolean =false;

  constructor(
    public dialogRef: MatDialogRef<EditCoursesComponent>,
    @Inject(MAT_DIALOG_DATA) public course: any,
    private fb: FormBuilder,
    private courseService: CourseService,
    private toastr: ToastrService
  )
   {
    this.course = this.course || {};

    this.frmMainCourse = this.fb.group({
      id: [this.course.id || '', Validators.required],
      courseName: [this.course.courseName || '', Validators.required],
      courseTypeId: [this.course.courseTypeId || '', Validators.required],
      courseSubTypeId: [this.course.courseSubTypeId || '', Validators.required],
      coursePrice: [this.course.coursePrice || 0, [Validators.required, Validators.min(0)]],
      courseDiscount: [this.course.courseDiscount || 0, [Validators.required, Validators.min(0)]],
      courseLink: [this.course.courseLink || '', Validators.pattern('https?://.+')],
      courseDescription: [this.course.courseDescription || '', Validators.required],
      courseStartDate: [this.course.courseStartDate || '', Validators.required],
      courseEndDate: [this.course.courseEndDate || '', Validators.required],
      courseStartTime: [this.course.courseStartTime || null, Validators.required],
      courseEndTime: [this.course.courseEndTime || null, Validators.required],
      isActive: new FormControl(false, [Validators.requiredTrue]),

    });
  }

  onSave(): void {
    if (this.frmMainCourse.invalid) {
      this.toastr.error('Please fill all required fields correctly.', 'Error');
      return;
    }

    const updatedCourseData = this.frmMainCourse.value;
    this.isSubmitting = true;

    setTimeout(() => {
      this.courseService.updateCourseDetail(updatedCourseData.id, updatedCourseData).subscribe(
        () => {
          this.toastr.success('Course updated successfully!', 'Success');
          this.isSubmitting = false;
          this.dialogRef.close(true);
        },
        (error) => {
          console.error('Error updating course:', error);
          this.toastr.error('Failed to update course. Please try again.', 'Error');
          this.isSubmitting = false;
        }
      );
    }, 3000);
  }
  onCancel(): void {
    this.dialogRef.close(false);
  }
}
