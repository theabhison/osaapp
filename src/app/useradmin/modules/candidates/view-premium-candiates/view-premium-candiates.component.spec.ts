import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPremiumCandiatesComponent } from './view-premium-candiates.component';

describe('ViewPremiumCandiatesComponent', () => {
  let component: ViewPremiumCandiatesComponent;
  let fixture: ComponentFixture<ViewPremiumCandiatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewPremiumCandiatesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewPremiumCandiatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
