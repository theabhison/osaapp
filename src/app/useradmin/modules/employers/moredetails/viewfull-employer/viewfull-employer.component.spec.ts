import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewfullEmployerComponent } from './viewfull-employer.component';

describe('ViewfullEmployerComponent', () => {
  let component: ViewfullEmployerComponent;
  let fixture: ComponentFixture<ViewfullEmployerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewfullEmployerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewfullEmployerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
