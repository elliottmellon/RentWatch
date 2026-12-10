import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { MatchList } from './match-list';

describe('MatchList', () => {
  let fixture: ComponentFixture<MatchList>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatchList],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(MatchList);
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => httpMock.verify());

  it('loads the current user\'s matches', async () => {
    httpMock.expectOne('http://localhost:5262/api/Match/user/1').flush([
      { watchProfileId: 1, userId: 1, listingId: 1, address: 'Gammel Kongevej 112', area: 'Frederiksberg', rent: 12500, rooms: 2, url: null },
    ]);
    await fixture.whenStable();

    expect(fixture.componentInstance.matches().length).toBe(1);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Gammel Kongevej 112');
  });
});
