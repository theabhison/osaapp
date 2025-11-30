import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EarlyBirdNotificationComponent } from './early-bird-notification.component';

describe('EarlyBirdNotificationComponent', () => {
  let component: EarlyBirdNotificationComponent;
  let fixture: ComponentFixture<EarlyBirdNotificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EarlyBirdNotificationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EarlyBirdNotificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
