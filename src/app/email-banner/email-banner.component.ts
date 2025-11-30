import { Component, OnInit } from '@angular/core';
import { NotificationService } from '../useradmin/services/notification.service';

@Component({
  selector: 'app-email-banner',
  standalone: false,
  templateUrl: './email-banner.component.html',
  styleUrl: './email-banner.component.scss'
})
export class EmailBannerComponent  implements OnInit{
  offerTitle = 'Offer Expiring Soon!';
  offerMessage = 'Your exclusive Java Full Stack course offer is about to expire. Don’t miss your chance to upgrade your skills and boost your career!';
  offerLink = '/java-fullstack-offer';
  constructor(private nofy:NotificationService){}
  ngOnInit(): void {
    this.nofy.currentmsg.subscribe({
      next:(data:any)=>{
        this.offerMessage=data;
      }
    })
  }

}
