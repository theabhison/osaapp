import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddcandiatesComponent } from './addcandiates.component';

describe('AddcandiatesComponent', () => {
  let component: AddcandiatesComponent;
  let fixture: ComponentFixture<AddcandiatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddcandiatesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddcandiatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
