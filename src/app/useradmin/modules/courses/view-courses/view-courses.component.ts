import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { CourseService } from '../../../services/course.service';
import { MatDialog } from '@angular/material/dialog';
import { AddCoursesComponent } from '../add-courses/add-courses.component';
import { EditCoursesComponent } from '../edit-courses/edit-courses.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-view-courses',
  standalone: false,
  templateUrl: './view-courses.component.html',
  styleUrl: './view-courses.component.scss',
})
export class ViewCoursesComponent  {


  courseData: any[] = [];

  isLoading: boolean = false;
  deleteMsg: boolean = false;

  confirmDeleteMsg: boolean = false;
  courseToDeleteId: number | null = null;

  isSubmitting: boolean = false;
  showSuccessMessage: boolean = false;

  searchBy: any;

  constructor(private courses: CourseService, private toastr: ToastrService, private dialog: MatDialog) {
     this.getCourseDetails();
  }

  getCourseDetails(): void {
    this.isLoading = true;
    this.courses.getCourses().subscribe(
      (data) => {
        this.courseData = data;
        this.isLoading = false;
        console.log('Data:', data);
      }
    );
  }

  onDelete(id: number): void {
    this.courseToDeleteId = id;
    this.confirmDeleteMsg = true;
  }

  confirmDelete(): void {
    if (this.courseToDeleteId !== null) {
      this.isLoading = true;
      this.courses.deleteCourseData(this.courseToDeleteId).subscribe(() => {
        this.confirmDeleteMsg = false;
        this.toastr.success('Course deleted successfully.', 'Success');

        setTimeout(() => {
          this.deleteMsg = false;
          this.getCourseDetails();
        }, 2000);
      });
    }
  }

  cancelDelete(): void {
    this.confirmDeleteMsg = false;
  }

  openCourseDialog(course: any): void {
    const dialogRef = this.dialog.open(EditCoursesComponent, {
      data: course,
      width: '700px',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.getCourseDetails();
      }
    });
  }
}
