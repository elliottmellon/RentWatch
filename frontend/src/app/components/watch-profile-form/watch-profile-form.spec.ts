import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { WatchProfileForm } from './watch-profile-form';

const API = 'http://localhost:5262/api';

// Builds the form, pretending the address has the given id (or none, for a new profile).
async function setup(id: string | null) {
  await TestBed.configureTestingModule({
    imports: [WatchProfileForm],
    providers: [
      provideRouter([]),
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap(id ? { id } : {}) } } },
    ],
  }).compileComponents();

  const fixture = TestBed.createComponent(WatchProfileForm);
  const httpMock = TestBed.inject(HttpTestingController);
  fixture.detectChanges();
  httpMock.expectOne(`${API}/Provider`).flush([{ id: 1, name: 'Kereby Udlejning', baseUrl: 'https://kereby.dk/bolig/' }]);
  return { fixture, httpMock };
}

describe('WatchProfileForm', () => {
  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('keeps Save disabled while the form is empty', async () => {
    const { fixture } = await setup(null);
    await fixture.whenStable();
    fixture.detectChanges();

    const save = (fixture.nativeElement as HTMLElement).querySelector('button[type=submit]') as HTMLButtonElement;
    expect(save.disabled).toBe(true);
  });

  it('creates a new profile with POST, then goes back to the list', async () => {
    const { fixture, httpMock } = await setup(null);
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const form = fixture.componentInstance;
    form.profile = { ...form.profile, providerId: 1, area: 'Østerbro', maxRent: 15000, minRooms: 2 };

    form.save();
    const req = httpMock.expectOne(`${API}/WatchProfile`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body.area).toBe('Østerbro');
    req.flush(null);

    expect(navigate).toHaveBeenCalledWith(['/profiles']);
  });

  it('loads the profile and saves with PUT when editing', async () => {
    const { fixture, httpMock } = await setup('3');
    httpMock.expectOne(`${API}/WatchProfile/3`).flush(
      { id: 3, userId: 1, providerId: 1, providerName: 'Kereby Udlejning', area: 'Amager', maxRent: 12000, minRooms: 2 });
    const form = fixture.componentInstance;
    expect(form.title()).toBe('Edit watch profile');
    expect(form.profile.area).toBe('Amager');

    vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    form.save();
    const req = httpMock.expectOne(`${API}/WatchProfile`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body.id).toBe(3);
    req.flush(null);
  });

  it('shows the API\'s error message when saving fails', async () => {
    const { fixture, httpMock } = await setup(null);
    fixture.componentInstance.save();
    httpMock.expectOne(`${API}/WatchProfile`)
      .flush({ message: 'Unknown provider.' }, { status: 400, statusText: 'Bad Request' });

    expect(fixture.componentInstance.errorMessage()).toBe('Unknown provider.');
  });
});
