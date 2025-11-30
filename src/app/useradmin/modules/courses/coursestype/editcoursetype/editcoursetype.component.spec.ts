import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditcoursetypeComponent } from './editcoursetype.component';

describe('EditcoursetypeComponent', () => {
  let component: EditcoursetypeComponent;
  let fixture: ComponentFixture<EditcoursetypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditcoursetypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditcoursetypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
