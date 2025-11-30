import { AfterViewInit, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-carousel',
  standalone: false,
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.scss'
})
export class CarouselComponent implements AfterViewInit ,OnInit {
ngOnInit(): void {


}

ngAfterViewInit() {
  const nextBtn = document.querySelector('.carousel-control-next') as HTMLElement;
  if (nextBtn) {
   

      nextBtn.click();


  }
}


}
