import { Component, Inject, inject, model, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { EmployerService } from '../../../../services/employer.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-showemployer',
  standalone: false,
  templateUrl: './showemployer.component.html',
  styleUrl: './showemployer.component.scss'
})
export class ShowemployerComponent implements OnInit {



  companyDetails: any;
  employerData: any;
  courseId: any;
  course: any;

  constructor(private employer: EmployerService, private route: ActivatedRoute, public dialogRef: MatDialogRef<ShowemployerComponent>,
      @Inject(MAT_DIALOG_DATA) public empData: any,) { }

  ngOnInit(): void {

    this.employerData=this.empData;
  }

 
}
