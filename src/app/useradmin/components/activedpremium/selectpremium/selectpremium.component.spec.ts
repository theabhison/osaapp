import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectpremiumComponent } from './selectpremium.component';

describe('SelectpremiumComponent', () => {
  let component: SelectpremiumComponent;
  let fixture: ComponentFixture<SelectpremiumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SelectpremiumComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectpremiumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
