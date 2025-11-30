import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmembershipComponent } from './admembership.component';

describe('AdmembershipComponent', () => {
  let component: AdmembershipComponent;
  let fixture: ComponentFixture<AdmembershipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdmembershipComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmembershipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
