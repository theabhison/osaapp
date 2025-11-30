import { TestBed } from '@angular/core/testing';

import { AcheiversService } from './acheivers.service';

describe('AcheiversService', () => {
  let service: AcheiversService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AcheiversService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
