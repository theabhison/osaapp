import { Component, OnInit, Renderer2 } from '@angular/core';
import { VisibleService } from './services/visible.service';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss'
})
export class AppComponent  implements OnInit {
  title = 'finalOsapp';

  public navservices: VisibleService; // Changed to public

  constructor(navservices: VisibleService ,private router: Router ) {
    this.navservices = navservices;
  }

  ngOnInit(): void {
    this.router.events.subscribe((evt) => {
      if (evt instanceof NavigationEnd) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }



}
