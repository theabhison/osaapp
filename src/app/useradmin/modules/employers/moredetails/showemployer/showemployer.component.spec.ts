import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowemployerComponent } from './showemployer.component';

describe('ShowemployerComponent', () => {
  let component: ShowemployerComponent;
  let fixture: ComponentFixture<ShowemployerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShowemployerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowemployerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
