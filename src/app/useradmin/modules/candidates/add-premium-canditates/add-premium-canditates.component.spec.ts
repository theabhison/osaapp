import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddPremiumCanditatesComponent } from './add-premium-canditates.component';

describe('AddPremiumCanditatesComponent', () => {
  let component: AddPremiumCanditatesComponent;
  let fixture: ComponentFixture<AddPremiumCanditatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddPremiumCanditatesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddPremiumCanditatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
