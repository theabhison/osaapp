import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembershiplanComponent } from './membershiplan.component';

describe('MembershiplanComponent', () => {
  let component: MembershiplanComponent;
  let fixture: ComponentFixture<MembershiplanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MembershiplanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MembershiplanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
