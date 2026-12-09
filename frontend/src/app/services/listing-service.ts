import { Injectable } from '@angular/core';
import { Listing } from '../models/listing';

@Injectable({ providedIn: 'root' })
export class ListingService {
  getListings(): Listing[] {
    return [
      {
        id: 1, providerId: 1, providerName: 'Kereby Udlejning',
        address: 'Gammel Kongevej 112, 3. tv', area: 'Frederiksberg',
        rent: 12500, rooms: 2, sizeM2: 68, status: 'available',
        externalId: '90101', url: null, postedAt: '2026-11-02T09:14:00',
      },
      {
        id: 2, providerId: 1, providerName: 'Kereby Udlejning',
        address: 'Nørrebrogade 45, 2. th', area: 'Nørrebro',
        rent: 9800, rooms: 1, sizeM2: 42, status: 'available',
        externalId: '90102', url: null, postedAt: '2026-11-03T10:00:00',
      },
      {
        id: 3, providerId: 1, providerName: 'Kereby Udlejning',
        address: 'Østerbrogade 88, 4. tv', area: 'Østerbro',
        rent: 15200, rooms: 3, sizeM2: 91, status: 'reserved',
        externalId: '90103', url: null, postedAt: '2026-11-04T08:30:00',
      },
    ];
  }
}