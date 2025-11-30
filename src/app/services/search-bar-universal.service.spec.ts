import { TestBed } from '@angular/core/testing';

import { SearchBarUniversalService } from './search-bar-universal.service';

describe('SearchBarUniversalService', () => {
  let service: SearchBarUniversalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SearchBarUniversalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
