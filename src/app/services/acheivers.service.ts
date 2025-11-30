import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AcheiversService {

  constructor() { }

  private placement:any[]=[
    {
      placedName:'Swapnil Bhamat',
      placedCompany:'MRRSoft',
      role:'TeamLead',
      package:'7.00',
      image:'assets/image/placed01.jpg'
    },
    {
      placedName:'Vinek Tiwari',
      placedCompany:'Cloud Web Solution',
      role:'Senior PHP Developer',
      package:'6.00',
      image:'assets/image/placed02.jpg'
    },
    {
      placedName:'Jaisal Jaiswal',
      placedCompany:'Capegemini',
      role:'Senior PHP Developer',
      package:'5.73',
      image:'assets/image/placed03.jpg'
    },
    {
      placedName:'Sachin Murme',
      placedCompany:'Infocept PVT .LTD',
      role:' PHP Developer',
      package:'5.6',
      image:'assets/image/placed04.jpg'
    },

    {
      placedName:'Vallakhi Dhudhiya',
      placedCompany:'MExcelle',
      role:' Laravel Developer',
      package:'4.50',
      image:'assets/image/placed05.jpg'
    },
    {
      placedName:'Abhishek Raut',
      placedCompany:'Smart Data Inc',
      role:' Senior PHP Developer',
      package:'4.5',
      image:'assets/image/placed06.jpg'
    },
    {
      placedName:'Bhumika Thakkar',
      placedCompany:'HCL Technologies PVT.Ltd(Hydrabad)',
      role:' Software Analyst',
      package:'3.3',
      image:'assets/image/placed07.jpg'
    },
    {
      placedName:'Yogesh Ghughal',
      placedCompany:'Pengvin CRM PVT Ltd',
      role:' CakePHP Developer',
      package:'3.00',
      image:'assets/image/placed08.jpg'
    },
    {
      placedName:'Sneha Wakode',
      placedCompany:'Perficient',
      role:' PHP Developer',
      package:'2.8',
      image:'assets/image/placed09.jpg'
    },
    {
      placedName:'Avinash Kunte',
      placedCompany:'Simple CRM',
      role:' Codeigniter Developer',
      package:'2.4',
      image:'assets/image/placed10.jpg'
    },
    {
      placedName:'Sanket Raut',
      placedCompany:'Driven Race & Club Solution',
      role:' PHP Developer',
      package:'2.4',
      image:'assets/image/placed11.jpg'
    },
    {
      placedName:'Shruti Holennavar',
      placedCompany:'Ranium System',
      role:' PHP Developer',
      package:'2.2',
      image:'assets/image/placed12.jpg'
    },

    {
      placedName:'Vrushbha Shirpurkar',
      placedCompany:'RS eBusiness Solution',
      role:' PHP Developer',
      package:'2.0',
      image:'assets/image/placed13.jpg'
    },

    {
      placedName:'Pallavi Fating',
      placedCompany:'Datalogy Software',
      role:' cakePHP Developer',
      package:'1.8',
      image:'assets/image/placed14.jpg'
    },
    {
      placedName:'Nishant Gadekar',
      placedCompany:'Province',
      role:' junior PHP Developer',
      package:'1.8',
      image:'assets/image/placed15.jpg'
    }

  ]

  getPlacedAll(){
    return this.placement;

  }
}
