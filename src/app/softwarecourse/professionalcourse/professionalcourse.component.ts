import { Component, OnInit } from '@angular/core';
import { CoursesService } from '../../services/courses.service';
import { MatDialog } from '@angular/material/dialog';
import { CoursedialogboxComponent } from '../../coursedialogbox/coursedialogbox.component';

@Component({
  selector: 'app-professionalcourse',
  standalone: false,
  templateUrl: './professionalcourse.component.html',
  styleUrl: './professionalcourse.component.scss'
})
export class ProfessionalcourseComponent implements OnInit {
  coursesData: any[] = [];
  filteredCourses: any[] = [];

  categories = [
    { id: 'professional', name: 'Professional Courses' },
    { id: 'crash', name: 'Crash Courses' },
  ];

  selectedCategory: string | null = null;

  constructor(
    private coursesService: CoursesService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getCourses();
  }

  getCourses(): void {
    this.coursesService.getProfessionalCourses().subscribe((data) => {
      this.coursesData = data;
    });
  }

  openCourseDialog(course: any): void {
    this.dialog.open(CoursedialogboxComponent, {
      data: course,
      width: '500px',
    });
  }

  filterByCategory(categoryId: string): void {
    this.selectedCategory = categoryId;
    this.filteredCourses = this.coursesData.filter(course =>
      course.category === categoryId
      // Assumes course objects have a 'category' property
    );
  }

  clearFilter(): void {
    this.selectedCategory = null;
    this.filteredCourses = [...this.coursesData]; // Reset to full list
  }

}
