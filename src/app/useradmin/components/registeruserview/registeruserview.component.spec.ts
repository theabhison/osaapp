import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisteruserviewComponent } from './registeruserview.component';

describe('RegisteruserviewComponent', () => {
  let component: RegisteruserviewComponent;
  let fixture: ComponentFixture<RegisteruserviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegisteruserviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisteruserviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
