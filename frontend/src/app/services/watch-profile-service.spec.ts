import { TestBed } from '@angular/core/testing';
import { WatchProfileService } from './watch-profile-service';

describe('WatchProfileService', () => {
  let service: WatchProfileService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WatchProfileService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
