import { Component, inject } from '@angular/core';
import { Listing } from '../../models/listing';
import { ListingService } from '../../services/listing-service';

@Component({
  imports: [],
  selector: 'app-listing-list',
  styleUrl: './listing-list.css',
  templateUrl: './listing-list.html',
})
export class ListingList {
  private listingService = inject(ListingService);

  listings: Listing[] = this.listingService.getListings();
}