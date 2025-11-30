import { Component } from '@angular/core';
import { CoursesService } from '../../services/courses.service';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CoursedialogboxComponent } from '../../coursedialogbox/coursedialogbox.component';

@Component({
  selector: 'app-crashcourse',
  standalone: false,
  templateUrl: './crashcourse.component.html',
  styleUrl: './crashcourse.component.scss'
})
export class CrashcourseComponent {

  coursesData: any[] = [];
  filteredCourses: any[] = [];
  activeTab: string = 'all';

  constructor(
    private coursesService: CoursesService,
    private dialog: MatDialog,
    private router: Router
  ) {
    this.loadCourses();
  }

  loadCourses() {
    this.coursesService.getCrashCourses().subscribe((data) => {
      this.coursesData = data;
    });
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;

    if (tab !== 'all') {
      this.router.navigate([`/software-courses/${tab}`]);
    }
  }



  openCourseDialog(course: any) {
    this.dialog.open(CoursedialogboxComponent, {
      data: course,
      width: '500px',
      panelClass: 'custom-dialog-container',
    });
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

}
