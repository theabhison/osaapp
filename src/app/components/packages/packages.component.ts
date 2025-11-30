import { Component, EventEmitter, Output } from '@angular/core';
import { PackageService } from '../../services/package.service';
import { Router } from '@angular/router';
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-packages',
  standalone: false,
  templateUrl: './packages.component.html',
  styleUrl: './packages.component.scss'
})
export class PackagesComponent {
  membershipPlans = [
    {
      "id": 1,
      "name": "Gold Membership",
      "tag": "Recruiter Lite 3.7x",
      "price": 4999,
      "currency": "INR",
      "validity": "12 Months",
      "color": "success",
      "tagColor": "success",
      "description": "Ideal for professionals seeking comprehensive growth.",
      "features": [
        "Access to all premium courses",
        "1-on-1 mentorship sessions",
        "Exclusive webinars",
        "Certification upon completion",
        "Early access to new courses",
        "Find qualified candidates faster with 20+ advanced search filters",
        "Get more responses with 30 InMail credits per month",
        "Save time with daily candidate recommendations & search alerts"
      ]
    },
    {
      "id": 2,
      "name": "Silver Membership",
      "tag": "Recommended 2.6x",
      "price": 2999,
      "currency": "INR",
      "validity": "6 Months",
      "color": "primary",
      "tagColor": "primary",
      "description": "Perfect for beginners starting their journey.",
      "features": [
        "Access to basic courses",
        "Community support",
        "Monthly newsletters",
        "See jobs where you’ll be a top applicant based on your skills",
        "Boost your chances of hearing back by marking your top choice jobs",
        "Directly message hiring managers with 5 InMail credits per month"
      ]
    },
    {
      "id": 3,
      "name": "Platinum Membership",
      "tag": "business 4.3x",
      "price": 9999,
      "currency": "INR",
      "validity": "24 Months",
      "color": "warning",
      "tagColor": "warning",
      "description": "For professionals aiming for excellence.",
      "subtitle": "Discover and engage top talent",
      "features": [
        "All Gold benefits",
        "Personalized coaching",
        "Priority customer support",
        "Find new leads with over 50 search filters",
        "Conversations started with 50 InMail credits each per month",
        "Save time with smart lead recommendations and saved searches"
      ]
    }
  ]
  ;


  constructor(private router:Router, private pay:PaymentService ){

  }




  sendSubscribe(data:any){
    this.pay.subsribeNow(data)
    this.router.navigate([`packages/${data.id}`])

  }
}
