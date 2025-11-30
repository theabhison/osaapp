import { CoursesService } from './../../../services/courses.service';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { tick } from '@angular/core/testing';
import { Router } from '@angular/router';


export interface Course {
  course_id: string;
  course_name: string;
  description: string;
  price: number;
  duration: string;
  rating: number;
  certification: string;
}


@Component({
  selector: 'app-allcourses',
  standalone: false,
  templateUrl: './allcourses.component.html',
  styleUrl: './allcourses.component.scss'
})
export class AllcoursesComponent implements OnInit {







  @Output() courseSelected = new EventEmitter<Course>();

  courses: Course[] = [];

  constructor(private router: Router, private coursesService: CoursesService) { }

  ngOnInit(): void {
    this.courses = this.coursesService.getCourses();
  }

 



  selectCourseBy(course: Course) {
    this.courseSelected.emit(course);
    console.log("Course selected:", course);
    this.router.navigate(['courses/professional-courses',course.course_id])

  }

  }

