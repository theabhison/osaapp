import { Component, Inject, OnInit } from '@angular/core';
import { EmployerService } from '../../../../services/employer.service';
import { ActivatedRoute } from '@angular/router';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-packageshow',
  standalone: false,
  templateUrl: './packageshow.component.html',
  styleUrl: './packageshow.component.scss'
})
export class PackageshowComponent implements OnInit {



  companyDetails: any;
  employerData: any;
  courseId: any;
  course: any;

  constructor(private employer: EmployerService, private route: ActivatedRoute, public dialogRef: MatDialogRef<PackageshowComponent>,
      @Inject(MAT_DIALOG_DATA) public empData: any,) { }

  ngOnInit(): void {

    this.employerData=this.empData;
  }


}
