import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { frontauthGuard } from './frontauth.guard';

describe('frontauthGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => frontauthGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
