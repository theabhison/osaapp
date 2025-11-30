import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AdmembershipComponent } from '../admembership/admembership.component';
import { MembershipService } from '../../../services/membership.service';
import { Router } from '@angular/router';
import { EditCoursesComponent } from '../../courses/edit-courses/edit-courses.component';

@Component({
  selector: 'app-viewmembership',
  standalone: false,
  templateUrl: './viewmembership.component.html',
  styleUrl: './viewmembership.component.scss'
})
export class ViewmembershipComponent { membership = {
  id: '1e56',
  name: 'Gold Membership',
  tag: 'Recruiter Lite 3.7x',
  price: 4999,
  currency: 'INR',
  validity: '12 Months',
  color: 'success',
  tagColor: 'success',
  description: 'Ideal for professionals seeking comprehensive growth.',
  features: [
    'Access to all premium courses',
    '1-on-1 mentorship sessions',
    'Exclusive webinars',
    'Certification upon completion',
    'Early access to new courses',
    'Find qualified candidates faster with 20+ advanced search filters',
    'Get more responses with 30 InMail credits per month',
    'Save time with daily candidate recommendations & search alerts'
  ]
};

displayedColumns: string[] = ['id', 'name', 'tag', 'price', 'validity', 'description', 'features'];
}
