import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EmployerService } from '../../../../services/employer.service';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-viewfull-employer',
  standalone: false,
  templateUrl: './viewfull-employer.component.html',
  styleUrl: './viewfull-employer.component.scss'
})
export class ViewfullEmployerComponent implements OnInit {



  companyDetails: any;
  employerData: any;
  courseId: any;
  course: any;

  constructor(private employer: EmployerService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.courseId = params.get('id'); // Corrected to courseId

      if (this.courseId) {
        this.loadCourseDetails(this.courseId);
      }
    });
  }

  loadCourseDetails(id: any): void {
    if (id) {
      this.employer.getEmployerById(id).subscribe({
        next: (Data) => {
          this.course = Data;
          console.log(this.course);
          this.employerData = this.course; // Assign the data to employerData

          this.loadCompanyDetails();
        },
        error: (error) => {
          console.error(`Error loading course with ID ${id}:`, error);
        },
      });
    }
  }

  loadCompanyDetails(): void {
    if (this.courseId) {
      this.employer.getEmployerById(this.courseId).subscribe({
        next: (data) => {
          this.companyDetails = data;
        },
        error: (error) => {
          console.error('Error loading company details:', error);
        },
      });
    }
  }
}
