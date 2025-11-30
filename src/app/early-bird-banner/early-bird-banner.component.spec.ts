import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EarlyBirdBannerComponent } from './early-bird-banner.component';

describe('EarlyBirdBannerComponent', () => {
  let component: EarlyBirdBannerComponent;
  let fixture: ComponentFixture<EarlyBirdBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EarlyBirdBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EarlyBirdBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
