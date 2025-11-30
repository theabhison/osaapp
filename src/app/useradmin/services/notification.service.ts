import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationSubject = new BehaviorSubject<string>('Welcome To Open Source Professional❤️️');


  public messageObservable: Observable<string> = this.notificationSubject.asObservable();
  private  messageSend= new BehaviorSubject<string>(" Welcome Cool Programmer.");
  currentmsg = this.messageSend.asObservable();



  constructor( ) { }


  sendMsg(msg:string){
    this.messageSend.next(msg);
  }

  sendNotification(message: string): void {
    this.notificationSubject.next(message);
  }
}
