import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditcoursesubtypeComponent } from './editcoursesubtype.component';

describe('EditcoursesubtypeComponent', () => {
  let component: EditcoursesubtypeComponent;
  let fixture: ComponentFixture<EditcoursesubtypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditcoursesubtypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditcoursesubtypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
