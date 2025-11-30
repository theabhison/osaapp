import { Router } from '@angular/router';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AuthlogService } from '../../services/authlog.service';

@Component({
  selector: 'app-tell-a-friend',
  standalone: false,
  templateUrl: './tell-a-friend.component.html',
  styleUrl: './tell-a-friend.component.scss',
})
export class TellAFriendComponent implements OnInit {
  constructor() {}
  ngOnInit(): void {}

  photos = [
    { img: '/assets/image/1_448675.png' },
    { img: './assets/image/2_9f62bb.png' },
    { img: './assets/image/3_3ee7ac.png' },
    { img: './assets/image/4_e63126.png' },
  ];
}
