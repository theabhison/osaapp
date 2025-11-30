import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-personal-round',
  standalone: false,
  templateUrl: './personal-round.component.html',
  styleUrl: './personal-round.component.scss'
})
export class PersonalRoundComponent {
  @Output() roundCompleted = new EventEmitter<number>();

  completeRound() {
    const score = Math.floor(Math.random() * 31) + 70; // Random score 70-100
    this.roundCompleted.emit(score);
  }
}
