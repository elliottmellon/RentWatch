import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { WatchProfileService } from './watch-profile-service';
import { SaveWatchProfile } from '../models/watch-profile';

describe('WatchProfileService', () => {
  const url = 'http://localhost:5262/api/WatchProfile';
  const profile: SaveWatchProfile = { userId: 1, providerId: 1, area: 'Østerbro', maxRent: 15000, minRooms: 2 };
  let service: WatchProfileService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(WatchProfileService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('getByUser sends GET /api/WatchProfile/user/{userId}', () => {
    service.getByUser(1).subscribe();
    const req = httpMock.expectOne(`${url}/user/1`);
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('create sends POST with the profile in the body', () => {
    service.create(profile).subscribe();
    const req = httpMock.expectOne(url);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(profile);
    req.flush(null);
  });

  it('update sends PUT with the id in the body', () => {
    service.update({ ...profile, id: 3 }).subscribe();
    const req = httpMock.expectOne(url);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body.id).toBe(3);
    req.flush(null);
  });

  it('delete sends DELETE /api/WatchProfile/{id}', () => {
    service.delete(3).subscribe();
    const req = httpMock.expectOne(`${url}/3`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
