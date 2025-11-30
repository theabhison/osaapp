import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BirdnotificationService } from '../../services/birdnotification.service';

@Component({
  selector: 'app-early-bird-notification',
  standalone: false,
  templateUrl: './early-bird-notification.component.html',
  styleUrl: './early-bird-notification.component.scss'
})
export class EarlyBirdNotificationComponent implements OnInit {
  notificationForm: FormGroup;
  title: any;
  message: any;
  daysLeft!: number;
  show!: boolean;
  constructor( private fb :FormBuilder,private notificationService:BirdnotificationService){

    this.notificationForm = this.fb.group({
      title: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]],
      expiry: ['', Validators.required], // date input
    });
  }
  ngOnInit(): void {
    const data = this.notificationService.getNotification();
    if (data) {
      const now = new Date();
      const expiryDate = new Date(data.expiry);
      if (now <= expiryDate) {
        this.title = data.title;
        this.message = data.message;
        // this.daysLeft = this.calculateDaysLeft(expiryDate);
        this.show = true;
      }
    }  }

  sendNotification(): void {
    if (this.notificationForm.valid) {
      const data = this.notificationForm.value;
      data.expiry = new Date(data.expiry).toISOString(); // store ISO format
      this.notificationService.setNotification(data);
      alert('Notification sent!');
      this.notificationForm.reset();
    }
  }


  cancelOffer(){
    const loacl= localStorage.getItem('earlyBirdNotification');
    if(loacl){

      localStorage.removeItem('earlyBirdNotification');
    }

  }

}
