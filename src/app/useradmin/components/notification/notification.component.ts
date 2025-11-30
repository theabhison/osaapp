import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from '../../services/notification.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-notification',
  standalone: false,
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent  {

  msgSend :boolean = false;
  msgForm!: FormGroup;
  alertMsg :boolean =false;

  constructor(private notificationService: NotificationService,private router:Router,private toastMsg:ToastrService) {
    this.msgForm =new FormGroup(
   {
    msg : new FormControl('',Validators.required)
   }
    )
  }



  sendMessage(msg:any) {
    this.toastMsg.success("Send Notification Succesfully...");
    this.notificationService.sendMsg(msg.value);
    console.log(msg.value)


  }
}
