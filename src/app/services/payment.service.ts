import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private membership:any[]=[]

  constructor() { }

  subsribeNow(data:any){
    this.membership.push(data);

  }
  getSelected(){
    return this.membership;
  }
  clearmembership(){
    return this.membership.splice(0);
  }
}
