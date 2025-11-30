import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddcoursetypeComponent } from './addcoursetype.component';

describe('AddcoursetypeComponent', () => {
  let component: AddcoursetypeComponent;
  let fixture: ComponentFixture<AddcoursetypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddcoursetypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddcoursetypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
