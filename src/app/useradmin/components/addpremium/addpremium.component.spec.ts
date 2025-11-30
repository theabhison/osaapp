import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddpremiumComponent } from './addpremium.component';

describe('AddpremiumComponent', () => {
  let component: AddpremiumComponent;
  let fixture: ComponentFixture<AddpremiumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddpremiumComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddpremiumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
