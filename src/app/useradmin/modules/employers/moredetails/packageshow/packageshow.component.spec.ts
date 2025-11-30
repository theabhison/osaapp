import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageshowComponent } from './packageshow.component';

describe('PackageshowComponent', () => {
  let component: PackageshowComponent;
  let fixture: ComponentFixture<PackageshowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PackageshowComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PackageshowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
