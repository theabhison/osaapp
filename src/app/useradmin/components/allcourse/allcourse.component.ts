import { Component, OnInit } from '@angular/core';
import { Course, CoursesService } from '../../../services/courses.service';
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';
import { EditCoursesComponent } from '../../modules/courses/edit-courses/edit-courses.component';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-allcourse',
  standalone: false,
  templateUrl: './allcourse.component.html',
  styleUrl: './allcourse.component.scss'
})
export class AllcourseComponent implements OnInit {
  allCourses: any[] = [];
  crashCourses: any[] = [];
  professionalCourses: any[] = [];
  courseData: any[] = [];

  isLoading: boolean = false;
  deleteMsg: boolean = false;
  confirmDeleteMsg: boolean = false;
  courseToDeleteId: number | null = null;
  searchBy: any;

  courseTypes: any[] = [];
  courseSummary: any[] = [];

  constructor(
    private coursesService: CourseService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.getCourseDetails();
  }

  getCourseDetails(): void {
    this.isLoading = true;

    this.coursesService.getCourses().subscribe(
      (data) => {
        this.courseData = data;
        this.allCourses = data;
        this.categorizeCourses();
        this.updateCourseSummary();
        this.isLoading = false;
        console.log('Data:', data);
      },
      (error) => {
        this.isLoading = false;
        console.error('Error fetching all courses:', error);
      }
    );
  }

  categorizeCourses() {
    this.crashCourses = this.allCourses.filter(course => course.courseTypeId === 'Crash Course');
    this.professionalCourses = this.allCourses.filter(course => course.courseTypeId === 'Professional Course');
    this.updateCourseTypes();
  }

  updateCourseTypes() {
    this.courseTypes = [
      { title: 'Crash Courses', data: this.crashCourses },
      { title: 'Professional Courses', data: this.professionalCourses }
    ];
  }

  updateCourseSummary() {
    this.courseSummary = [
      { category: 'All Courses', count: this.allCourses.length },
      { category: 'Crash Courses', count: this.crashCourses.length },
      { category: 'Professional Courses', count: this.professionalCourses.length }
    ];
  }

  onDelete(id: number): void {
    this.courseToDeleteId = id;
    this.confirmDeleteMsg = true;
  }

  confirmDelete(): void {
    if (this.courseToDeleteId !== null) {
      this.isLoading = true;
      this.coursesService.deleteCourseData(this.courseToDeleteId).subscribe(() => {
        this.confirmDeleteMsg = false;
        this.toastr.success('Course deleted successfully.', 'Success');
        this.getCourseDetails();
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
