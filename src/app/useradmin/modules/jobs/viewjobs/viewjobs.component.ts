import { Component, OnInit } from '@angular/core';
interface JobPost {
  title: string;
  company: string;
  workplace: string;
  location: string;
  jobType: string;
  industry: string;
  experienceLevel: string;
  description: string;
  skills: string;
  salary?: string;
  applyUrl: string;
}
@Component({
  selector: 'app-viewjobs',
  standalone: false,
  templateUrl: './viewjobs.component.html',
  styleUrl: './viewjobs.component.scss'
})
export class ViewjobsComponent implements OnInit {

  jobsArray: JobPost[] = [
    {
      title: 'Frontend Developer',
      company: 'Tech Corp',
      workplace: 'Remote',
      location: 'Bangalore',
      jobType: 'Full-time',
      industry: 'IT',
      experienceLevel: 'Mid level',
      description: 'Great role for experienced Angular developer',
      skills: 'Angular, TypeScript, RxJS',
      salary: '₹6 - ₹8 LPA',
      applyUrl: 'https://techcorp.com/apply'
    },
    // You can add more jobs here
  ];

  displayedColumns: string[] = [
    'title',
    'company',
    'workplace',
    'location',
    'jobType',
    'industry',
    'experienceLevel',
    'salary',
    'applyUrl',
  ];

  constructor() { }

  ngOnInit(): void { }

}
