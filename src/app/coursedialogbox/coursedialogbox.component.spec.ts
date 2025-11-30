import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoursedialogboxComponent } from './coursedialogbox.component';

describe('CoursedialogboxComponent', () => {
  let component: CoursedialogboxComponent;
  let fixture: ComponentFixture<CoursedialogboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CoursedialogboxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoursedialogboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
