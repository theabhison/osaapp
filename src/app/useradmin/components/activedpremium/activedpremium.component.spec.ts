import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivedpremiumComponent } from './activedpremium.component';

describe('ActivedpremiumComponent', () => {
  let component: ActivedpremiumComponent;
  let fixture: ComponentFixture<ActivedpremiumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ActivedpremiumComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActivedpremiumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
