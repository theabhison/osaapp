import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TellAFriendComponent } from './tell-a-friend.component';

describe('TellAFriendComponent', () => {
  let component: TellAFriendComponent;
  let fixture: ComponentFixture<TellAFriendComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TellAFriendComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TellAFriendComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
