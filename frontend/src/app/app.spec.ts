import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';

describe('App', () => {
  let httpMock: HttpTestingController;
  const matchUrl = 'http://localhost:5262/api/Match/user/1';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show the RentWatch name and three menu links', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    httpMock.match(matchUrl).forEach(req => req.flush([]));
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('h1')?.textContent).toContain('RentWatch');
    expect(page.querySelectorAll('nav a').length).toBe(3);
  });

  it('should show the number of matches as a badge on My matches', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const match = { watchProfileId: 1, userId: 1, listingId: 1, address: 'A', area: 'Nørrebro', rent: 9000, rooms: 2, url: null };
    httpMock.match(matchUrl).forEach(req => req.flush([match, { ...match, listingId: 2 }, { ...match, listingId: 3 }]));
    fixture.detectChanges();
    await fixture.whenStable();
    const badge = (fixture.nativeElement as HTMLElement).querySelector('.matches-link .badge');

    expect(badge?.textContent?.trim()).toBe('3');
  });

  it('should hide the badge when there are no matches', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    httpMock.match(matchUrl).forEach(req => req.flush([]));
    fixture.detectChanges();
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('.badge')).toBeNull();
  });
});
