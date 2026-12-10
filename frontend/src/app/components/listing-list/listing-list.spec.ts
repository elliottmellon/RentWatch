import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ListingList } from './listing-list';

describe('ListingList', () => {
  let fixture: ComponentFixture<ListingList>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListingList],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(ListingList);
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges(); // runs ngOnInit, which asks the API for listings
  });

  afterEach(() => httpMock.verify());

  it('shows one card per listing the API returns', async () => {
    httpMock.expectOne('http://localhost:5262/api/Listing').flush([
      { id: 1, providerId: 1, providerName: 'Kereby Udlejning', address: 'Gammel Kongevej 112', area: 'Frederiksberg',
        rent: 12500, rooms: 2, sizeM2: 68, status: 'available', externalId: '90101', url: null, postedAt: '2026-11-02T09:14:00' },
      { id: 2, providerId: 1, providerName: 'Kereby Udlejning', address: 'Falkoner Allé 41', area: 'Frederiksberg',
        rent: 9800, rooms: 1, sizeM2: 42, status: 'reserved', externalId: '90102', url: null, postedAt: '2026-11-02T14:30:00' },
    ]);
    await fixture.whenStable();

    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.card');
    expect(cards.length).toBe(2);
    expect(cards[0].textContent).toContain('Gammel Kongevej 112');
  });
});
