import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WatchProfileForm } from './watch-profile-form';

describe('WatchProfileForm', () => {
  let component: WatchProfileForm;
  let fixture: ComponentFixture<WatchProfileForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatchProfileForm],
    }).compileComponents();

    fixture = TestBed.createComponent(WatchProfileForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
