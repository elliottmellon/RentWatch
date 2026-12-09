import { Component, OnInit, inject, signal } from '@angular/core';
import { Listing } from '../../models/listing';
import { ListingService } from '../../services/listing-service';

@Component({
  imports: [],
  selector: 'app-listing-list',
  styleUrl: './listing-list.css',
  templateUrl: './listing-list.html',
})
export class ListingList implements OnInit {
  private listingService = inject(ListingService);

  listings = signal<Listing[]>([]);

  ngOnInit() {
    this.listingService.getListings().subscribe(data => {
      this.listings.set(data);
    });
  }
}