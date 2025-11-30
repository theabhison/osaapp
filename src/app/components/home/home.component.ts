import { AfterViewInit, Component, HostListener } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent  implements AfterViewInit{

  constructor(private toast:ToastrService){
    // this.toast.info("WELCOME TO OPEN SOURCE PROFESSIONAL...");
    toast.currentlyActive
  }

  photos = [
    { img: '/assets/image/1_448675.png' },
    { img: './assets/image/2_9f62bb.png' },
    { img: './assets/image/3_3ee7ac.png' },
    { img: './assets/image/4_e63126.png' }
  ];


  ngAfterViewInit(): void {
    this.toggleFixedBox(); // check initially
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.toggleFixedBox();
  }

  private toggleFixedBox(): void {
    const box = document.querySelector('.menuban') as HTMLElement;
    if (box) {
      if (window.scrollY > 30) {
        box.classList.add('show');
      } else {
        box.classList.remove('show');
      }
    }
  }
}
