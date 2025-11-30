import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingalleryComponent } from './trainingallery.component';

describe('TrainingalleryComponent', () => {
  let component: TrainingalleryComponent;
  let fixture: ComponentFixture<TrainingalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TrainingalleryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainingalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
