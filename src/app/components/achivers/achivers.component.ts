import { Component, OnInit } from '@angular/core';
import { AcheiversService } from '../../services/acheivers.service';

@Component({
  selector: 'app-achivers',
  standalone: false,
  templateUrl: './achivers.component.html',
  styleUrl: './achivers.component.scss'
})
export class AchiversComponent implements OnInit {
  placedArray:any;
  constructor(private placement:AcheiversService){

  }
  ngOnInit(): void {
    this.placedArray=this.placement.getPlacedAll();
  }

}
