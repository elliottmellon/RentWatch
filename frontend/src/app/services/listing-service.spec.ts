import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ListingService } from './listing-service';

describe('ListingService', () => {
  let service: ListingService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ListingService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  // Fails if a test made an HTTP call it did not expect.
  afterEach(() => httpMock.verify());

  it('getListings sends GET /api/Listing', () => {
    service.getListings().subscribe();

    const req = httpMock.expectOne('http://localhost:5262/api/Listing');
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('getById sends GET /api/Listing/{id}', () => {
    service.getById(4).subscribe();

    const req = httpMock.expectOne('http://localhost:5262/api/Listing/4');
    expect(req.request.method).toBe('GET');
    req.flush({});
  });
});
