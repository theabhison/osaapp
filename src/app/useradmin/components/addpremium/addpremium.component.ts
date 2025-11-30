import { Component, inject, OnInit } from '@angular/core';
import { FormControl, NgForm } from '@angular/forms';
import { map, Observable, startWith } from 'rxjs';
import { EmployerService } from '../../services/employer.service';
import { AddpremiumService } from '../../services/addpremium.service';
import { Router } from '@angular/router';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-addpremium',
  standalone: false,
  templateUrl: './addpremium.component.html',
  styleUrl: './addpremium.component.scss'
})
export class AddpremiumComponent implements OnInit {

  data = inject(MAT_DIALOG_DATA);
  dialogRef = inject(MatDialogRef<AddpremiumComponent>);
  employerOption: any[] = [];
  myControl = new FormControl('');
  filteredOptions!: Observable<string[]>;
  selectedPackage: string | undefined;
  selectedEmployer: any;


  interviewStatus: string = ''; // NEW field for Interview Status

  constructor(
    private employer: EmployerService,
    private premium: AddpremiumService,
     // Inject your service
     private router:Router
  ) {}

  ngOnInit(): void {
    this.employer.getCompanyDetails().subscribe({
      next: (data) => {
        if (Array.isArray(data)) {
          this.employerOption = data;
          this.filteredOptions = this.myControl.valueChanges.pipe(
            startWith(''),
            map((value) => this._filter(value || ''))
          );
        } else {
          console.error('Data from getCompanyDetails is not an array:', data);
        }
      },
      error: (error) => {
        console.error('Error fetching company details:', error);
      },
    });
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.employerOption
      .filter((option: any) => option.email.toLowerCase().includes(filterValue))
      .map((option) => option.email);
  }

  onOptionSelected(event: MatAutocompleteSelectedEvent): void {
    this.selectedEmployer = this.employerOption.find(
      (option: any) => option.email === event.option.viewValue
    );
    console.log('Selected Employer Object:', this.selectedEmployer);
  }

  onSubmit(data:NgForm): void {
    if (this.selectedEmployer && this.selectedPackage) {
      // Append the selected package to the selected employer object
      const payload = {
        ...this.selectedEmployer,
        interviewStatus :this.interviewStatus,
        selectedPackage: this.selectedPackage,
      };

      console.log('Payload to send:', payload);
      console.log('Interview Status:', this.interviewStatus);


      this.premium.addPremiumPackages(payload).subscribe({
        next: (response) => {
          console.log('API Response:', response);
          this.dialogRef.close();
          this.router.navigate(['/useradmin/mainpanel/activepremium'])

        },
        error: (error) => {
          console.error('API Error:', error);

        },
      });
    } else {
      console.error('Please select an employer and a package.');
    }
  }
}
