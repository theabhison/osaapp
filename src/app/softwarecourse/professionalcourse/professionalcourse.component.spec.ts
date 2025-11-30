import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfessionalcourseComponent } from './professionalcourse.component';

describe('ProfessionalcourseComponent', () => {
  let component: ProfessionalcourseComponent;
  let fixture: ComponentFixture<ProfessionalcourseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProfessionalcourseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfessionalcourseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
