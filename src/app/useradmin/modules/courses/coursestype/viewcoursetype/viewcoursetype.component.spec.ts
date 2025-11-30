import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewcoursetypeComponent } from './viewcoursetype.component';

describe('ViewcoursetypeComponent', () => {
  let component: ViewcoursetypeComponent;
  let fixture: ComponentFixture<ViewcoursetypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewcoursetypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewcoursetypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
