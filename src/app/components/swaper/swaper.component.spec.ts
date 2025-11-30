import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwaperComponent } from './swaper.component';

describe('SwaperComponent', () => {
  let component: SwaperComponent;
  let fixture: ComponentFixture<SwaperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SwaperComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwaperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
