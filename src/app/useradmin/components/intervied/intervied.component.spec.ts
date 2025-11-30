import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterviedComponent } from './intervied.component';

describe('InterviedComponent', () => {
  let component: InterviedComponent;
  let fixture: ComponentFixture<InterviedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InterviedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InterviedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
