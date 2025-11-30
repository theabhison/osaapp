import { TestBed } from '@angular/core/testing';

import { SelectedInterviewService } from './selected-interview.service';

describe('SelectedInterviewService', () => {
  let service: SelectedInterviewService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SelectedInterviewService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
