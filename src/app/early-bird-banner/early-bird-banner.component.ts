import { Component, OnInit } from '@angular/core';
import { BirdnotificationService } from '../useradmin/services/birdnotification.service';

@Component({
  selector: 'app-early-bird-banner',
  standalone: false,
  templateUrl: './early-bird-banner.component.html',
  styleUrl: './early-bird-banner.component.scss'
})
export class EarlyBirdBannerComponent implements OnInit {
  title: any;
  message: any;
  daysLeft!: number;
  show!: boolean;
  constructor(private notificationService:BirdnotificationService ){

  }

  ngOnInit(): void {
    const data = this.notificationService.getNotification();
    if (data) {
      const now = new Date();
      const expiryDate = new Date(data.expiry);
      if (now <= expiryDate) {
        this.title = data.title;
        this.message = data.message;
        this.daysLeft = this.calculateDaysLeft(expiryDate);
        this.show = true;
      }
    }
  }

  calculateDaysLeft(expiry: Date): number {
    const now = new Date();
    const diffMs = expiry.getTime() - now.getTime();
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  }


}
