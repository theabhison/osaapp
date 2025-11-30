import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletecoursetypeComponent } from './deletecoursetype.component';

describe('DeletecoursetypeComponent', () => {
  let component: DeletecoursetypeComponent;
  let fixture: ComponentFixture<DeletecoursetypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DeletecoursetypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeletecoursetypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
