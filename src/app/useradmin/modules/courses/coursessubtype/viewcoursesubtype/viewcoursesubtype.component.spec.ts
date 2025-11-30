import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewcoursesubtypeComponent } from './viewcoursesubtype.component';

describe('ViewcoursesubtypeComponent', () => {
  let component: ViewcoursesubtypeComponent;
  let fixture: ComponentFixture<ViewcoursesubtypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewcoursesubtypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewcoursesubtypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
