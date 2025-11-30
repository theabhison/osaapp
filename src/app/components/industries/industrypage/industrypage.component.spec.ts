import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndustrypageComponent } from './industrypage.component';

describe('IndustrypageComponent', () => {
  let component: IndustrypageComponent;
  let fixture: ComponentFixture<IndustrypageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IndustrypageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndustrypageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
