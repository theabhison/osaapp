import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrifileComponent } from './prifile.component';

describe('PrifileComponent', () => {
  let component: PrifileComponent;
  let fixture: ComponentFixture<PrifileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PrifileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrifileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
