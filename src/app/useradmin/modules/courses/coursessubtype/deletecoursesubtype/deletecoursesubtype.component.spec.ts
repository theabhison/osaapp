import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletecoursesubtypeComponent } from './deletecoursesubtype.component';

describe('DeletecoursesubtypeComponent', () => {
  let component: DeletecoursesubtypeComponent;
  let fixture: ComponentFixture<DeletecoursesubtypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DeletecoursesubtypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeletecoursesubtypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
