import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddcoursesubtypeComponent } from './addcoursesubtype.component';

describe('AddcoursesubtypeComponent', () => {
  let component: AddcoursesubtypeComponent;
  let fixture: ComponentFixture<AddcoursesubtypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddcoursesubtypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddcoursesubtypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
