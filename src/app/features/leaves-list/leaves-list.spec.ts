import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LeavesList } from './leaves-list';

describe('LeavesList', () => {
  let component: LeavesList;
  let fixture: ComponentFixture<LeavesList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeavesList],
    }).compileComponents();

    fixture = TestBed.createComponent(LeavesList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});
