import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateregisteruserComponent } from './updateregisteruser.component';

describe('UpdateregisteruserComponent', () => {
  let component: UpdateregisteruserComponent;
  let fixture: ComponentFixture<UpdateregisteruserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UpdateregisteruserComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateregisteruserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
