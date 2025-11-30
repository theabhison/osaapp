import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddcandiateComponent } from './addcandiate.component';

describe('AddcandiateComponent', () => {
  let component: AddcandiateComponent;
  let fixture: ComponentFixture<AddcandiateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddcandiateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddcandiateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
