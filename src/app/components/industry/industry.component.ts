import { AfterViewInit, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { IndustryService } from '../../services/industry.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-industry',
  standalone: false,
  templateUrl: './industry.component.html',
  styleUrl: './industry.component.scss'
})
export class IndustryComponent implements OnInit, AfterViewInit {


  industryArray:any;
  @Output() selectedIndustry= new EventEmitter<any>();
  constructor(private industry:IndustryService,private router:Router){

  }
  ngAfterViewInit(): void {

    // console.log(this.industry.getIndustry());
    this.industryArray= this.industry.getIndustry();
    console.log(this.industryArray);
  }
  ngOnInit(): void {
    this.industryArray= this.industry.getIndustry();
  }


  checkIndustry(data:any){
    console.log("send"+ data);
    this.selectedIndustry.emit(data);
    this.router.navigate([`industry/${data.industry}`])

  }

}
