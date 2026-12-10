import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { WatchProfileList } from './watch-profile-list';

describe('WatchProfileList', () => {
  let fixture: ComponentFixture<WatchProfileList>;
  let httpMock: HttpTestingController;
  const profile = { id: 3, userId: 1, providerId: 1, providerName: 'Kereby Udlejning', area: 'Østerbro', maxRent: 15000, minRooms: 2 };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WatchProfileList],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(WatchProfileList);
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    httpMock.expectOne('http://localhost:5262/api/WatchProfile/user/1').flush([profile]);
  });

  afterEach(() => {
    httpMock.verify();
    vi.restoreAllMocks();
  });

  it('loads the current user\'s watch profiles', () => {
    expect(fixture.componentInstance.profiles().length).toBe(1);
  });

  it('removes a profile from the list after the API deletes it', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true); // the user clicks OK

    fixture.componentInstance.deleteProfile(profile);
    const req = httpMock.expectOne('http://localhost:5262/api/WatchProfile/3');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);

    expect(fixture.componentInstance.profiles().length).toBe(0);
  });
});
