import { TestBed } from '@angular/core/testing';

import { AddpremiumService } from './addpremium.service';

describe('AddpremiumService', () => {
  let service: AddpremiumService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AddpremiumService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
