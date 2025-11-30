import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StarDatingComponent } from './star-dating.component';

describe('StarDatingComponent', () => {
  let component: StarDatingComponent;
  let fixture: ComponentFixture<StarDatingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StarDatingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StarDatingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
