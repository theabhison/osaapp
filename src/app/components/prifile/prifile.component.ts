import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { ProfileService } from '../../services/profile.service';
import { ProfileditComponent } from '../profiledit/profiledit.component';
import { Observable, Observer } from 'rxjs';
export interface ExampleTab {
  label: string;
  content: string;
}
@Component({
  selector: 'app-prifile',
  standalone: false,
  templateUrl: './prifile.component.html',
  styleUrl: './prifile.component.scss'
})
export class PrifileComponent {
  asyncTabs: Observable<ExampleTab[]>;

  jobList = [
    {
      title: 'Hiring For Blended Process ',
      company: 'Startek',
      reviews: 3.1,
      logo: 'assets/startek-logo.png',
      experience: '0 - 3',
      salary: '2 - 2.25 Lacs P.A.',
      location: 'Remote',
      hiringOffice: 'Lucknow',
    },
    {
      title: 'Blended Process - Remote',
      company: 'Tech Mahindra',
      reviews: 4.0,
      logo: 'assets/techmahindra-logo.png',
      experience: '1 - 4',
      salary: '2.5 - 3 Lacs P.A.',
      location: 'Remote',
      hiringOffice: 'Pune',
    },
    {
      title: 'Customer Support WFH',
      company: 'Wipro',
      reviews: 4.2,
      logo: 'assets/wipro-logo.png',
      experience: '0 - 2',
      salary: '2.2 - 2.6 Lacs P.A.',
      location: 'Remote',
      hiringOffice: 'Bangalore',
    },
    {
      title: 'Voice Process Executive',
      company: 'Concentrix',
      reviews: 3.8,
      logo: 'assets/concentrix-logo.png',
      experience: '0 - 1',
      salary: '1.8 - 2.2 Lacs P.A.',
      location: 'Remote',
      hiringOffice: 'Noida',
    },
  ];

  constructor() {
    this.asyncTabs = new Observable((observer: Observer<ExampleTab[]>) => {
      setTimeout(() => {
        observer.next([
          {label: 'Profile (24)', content: 'Content 1'},
          {label: 'You might like (75)', content: 'Content 2'},
          {label: 'Preferences (0)', content: 'Content 3'},
        ]);
      }, 1000);
    });
  }






}
