import { Component } from '@angular/core';

@Component({
  selector: 'app-cards',
  standalone: false,
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.scss'
})
export class CardsComponent {


  cards=[
    {
      "content":"Candidates are interviewed at our office premises by MNC level companies for technical and practical round.",
      "avatar":"/assets/c2.png"
    },
    {
      "content":"Top MNCs IT Companies CTOs,CEOs and HRs are in discussion for PHP development growth.",
      "avatar":"/assets/c3.png"
    },
    {
      "content":"Angular/React Technologies Front End Experts guiding Engineers on how to improve concepts,technical skills through practical live project work.",
      "avatar":"/assets/c1.png"
    },
    {
      "content":"Our Angular/React Technologies Experts called by Microsoft for Open Source Collaboration of PHP/Java Spring Boot Technologies on Azure Domain.",
      "avatar":"/assets/c4.png"
    }

  ]

}
