import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestassignmentComponent } from './testassignment.component';

describe('TestassignmentComponent', () => {
  let component: TestassignmentComponent;
  let fixture: ComponentFixture<TestassignmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestassignmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestassignmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
