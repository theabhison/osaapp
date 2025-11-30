import { TestBed } from '@angular/core/testing';

import { BirdnotificationService } from './birdnotification.service';

describe('BirdnotificationService', () => {
  let service: BirdnotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BirdnotificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
