import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AchiversComponent } from './achivers.component';

describe('AchiversComponent', () => {
  let component: AchiversComponent;
  let fixture: ComponentFixture<AchiversComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AchiversComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AchiversComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
