import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonalRoundComponent } from './personal-round.component';

describe('PersonalRoundComponent', () => {
  let component: PersonalRoundComponent;
  let fixture: ComponentFixture<PersonalRoundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PersonalRoundComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PersonalRoundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
