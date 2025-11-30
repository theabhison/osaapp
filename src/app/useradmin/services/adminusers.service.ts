import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminusersService {

  constructor() { }



  isActive():number{
   let countuser =0;
    const local= localStorage.getItem("UserLoggedIn");
    if(local != null){
      const count = JSON.parse(local)
      const c1:any[]=[];
      c1.push(count)
       countuser= c1.length;
    }else{
      let count:any;
      console.log(count);
    }
    return countuser;
    }

    isInActive() :number{
      const local= localStorage.getItem("userRegistration");
      let countuser =0;

      if(local != null){
        const count = JSON.parse(local)
        const c1:any[]=[];
        c1.push(count)
         countuser= c1.length;
      }else{
        let count:any;
        console.log(count);
      }
      return countuser;

    }
}
