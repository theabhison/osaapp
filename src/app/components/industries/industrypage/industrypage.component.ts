import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IndustryService } from '../../../services/industry.service';

@Component({
  selector: 'app-industrypage',
  standalone: false,
  templateUrl: './industrypage.component.html',
  styleUrl: './industrypage.component.scss'
})
export class IndustrypageComponent implements OnInit {

  indust:any;
  industryId: string | null = null;
  summaryPart:any;
  constructor( private actived:ActivatedRoute,private industry:IndustryService){

  }
  ngOnInit(): void {

    this.actived.paramMap.subscribe((params)=>{
      this.industryId=     params.get('id');

      if(this.industryId){
        this.loadCourseDetails(this.industryId)

      }

    })
  }


  loadCourseDetails(id: any): void {
    this.indust = this.industry.getCourseById(id);
    this.summaryPart=this.indust
    console.log("hello"+ this.summaryPart );
    if (!this.indust) {
      console.warn(`Course with ID ${id} not found.`);
    }
  }


}
