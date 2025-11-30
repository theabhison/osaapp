import { Router } from '@angular/router';
import { Component, EventEmitter, inject, OnInit, Output, ViewChild } from '@angular/core';
import { CourseService } from '../../../services/course.service';
import { EmployerService } from '../../../services/employer.service';
import { MatDialog } from '@angular/material/dialog';
import { EditEmployerComponent } from '../edit-employer/edit-employer.component';
import { ToastrService } from 'ngx-toastr';
import { AddpremiumService } from '../../../services/addpremium.service';
import { AddEmployerComponent } from '../add-employer/add-employer.component';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-view-employer',
  standalone: false,
  templateUrl: './view-employer.component.html',
  styleUrl: './view-employer.component.scss'
})
export class ViewEmployerComponent implements OnInit {
  isLoading = false;
  employers: any[] = [];
  searchBy: string = '';
  confirmDeleteMsg = false;
  employerToDeleteId: number | null = null;

  mydate:number =new Date().getFullYear();

  @Output() employerUpdated = new EventEmitter<void>();
  @Output() employerUpdated1 = new EventEmitter<void>();
  displayedColumns: string[] = ['position', 'Email', 'Industry_Type', 'Company_Type','Country','Contact_Number','Contact_Person','expire','Action','Details'];
  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator) paginator?: MatPaginator;

  constructor(
    private employerService: EmployerService,
    private toastr: ToastrService,
    public dialog: MatDialog,
    private router: Router,
    private addpre:AddpremiumService
  ) {}

  ngOnInit(): void {

    this.getEmployers();
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
  }

  getEmployers(): void {
    this.isLoading = true;
    this.employerService.getCompanyDetails().subscribe(
      (data) => {
        this.employers = data.map((employer:any) => ({...employer, showDetails: false})); //initialize show details
        this.isLoading = false;
        this.dataSource.data =this.employers;

        console.log( this.employers);
        console.log(this.dataSource);
      },
      () => {
        this.toastr.error('Failed to load employers.', 'Error');
        this.isLoading = false;
      }
    );
  }

  toggleDetails(company: any) {

    this.employerUpdated.emit(company);
    console.log('employer selected:', company);
    this.router.navigate(['/useradmin/mainpanel/employers/add-employerDetails', company.id]);
  }

  onDelete(id: number): void {
    this.employerToDeleteId = id;
    this.confirmDeleteMsg = true;
  }

  selectCompanyby(employer: any) {
    this.employerUpdated.emit(employer);
    console.log('employer selected:', employer);
    this.router.navigate(['/useradmin/mainpanel/employers/add-employerDetail', employer.id]);
  }

  confirmDelete(): void {
    if (this.employerToDeleteId !== null) {
      this.employerService.deleteCompanyData(this.employerToDeleteId).subscribe(
        () => {
          this.toastr.success('Employer deleted successfully!', 'Deleted');
          this.getEmployers();
          this.confirmDeleteMsg = false;
          this.employerUpdated.emit(); // Emit the event after successful delete
        },
        () => {
          this.toastr.error('Failed to delete employer.', 'Error');
        }
      );
      this.addpre.deleteCompanyData(this.employerToDeleteId).subscribe(
        () => {

          this.getEmployers();
          this.confirmDeleteMsg = false;
          this.employerUpdated.emit(); // Emit the event after successful delete
        },
        () => {
          this.toastr.error('Failed to delete employer.', 'Error');
        }
      )
    }
  }

  cancelDelete(): void {
    this.confirmDeleteMsg = false;
  }

  openEditDialog(empData?: any): void {
    const dialogRef = this.dialog.open(AddEmployerComponent, {
      // width: '500px',
      data: empData || null,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.getEmployers();
        this.employerUpdated.emit(); // Emit the event after successful edit
      }
    });
  }



  sendExpireEmail(){

    const sendCount= setInterval(()=>{
      this.toastr.warning("package will be expire soon ...");

      setTimeout(() => {
        clearInterval(sendCount);

      }, 100);

    },300)

  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
