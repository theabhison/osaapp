import { Component } from '@angular/core';

@Component({
  selector: 'app-adminfooter',
  standalone: false,
  templateUrl: './adminfooter.component.html',
  styleUrl: './adminfooter.component.scss'
})
export class AdminfooterComponent {
  currentYear: number = new Date().getFullYear();

}
