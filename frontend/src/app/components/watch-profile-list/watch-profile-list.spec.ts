import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WatchProfileList } from './watch-profile-list';

describe('WatchProfileList', () => {
  let component: WatchProfileList;
  let fixture: ComponentFixture<WatchProfileList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatchProfileList],
    }).compileComponents();

    fixture = TestBed.createComponent(WatchProfileList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
