import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ListingDetail } from './listing-detail';

describe('ListingDetail', () => {
  let fixture: ComponentFixture<ListingDetail>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListingDetail],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        // Pretend the address is /listings/4
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap({ id: '4' }) } } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ListingDetail);
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => httpMock.verify());

  it('asks the API for the listing in the address', () => {
    const req = httpMock.expectOne('http://localhost:5262/api/Listing/4');
    expect(req.request.method).toBe('GET');
    req.flush({});
  });

  it('shows "not found" when the API answers 404', () => {
    httpMock.expectOne('http://localhost:5262/api/Listing/4')
      .flush('Not found', { status: 404, statusText: 'Not Found' });

    expect(fixture.componentInstance.notFound()).toBe(true);
  });
});
