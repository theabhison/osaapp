import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BirdnotificationService {

  constructor() { }

  setNotification(data: { title: string; message: string; expiry: string }) {
    localStorage.setItem('earlyBirdNotification', JSON.stringify(data));
  }

  getNotification() {
    const raw = localStorage.getItem('earlyBirdNotification');
    return raw ? JSON.parse(raw) : null;
  }

}
