import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Listing } from '../../models/listing';
import { ListingService } from '../../services/listing-service';

@Component({
  imports: [DatePipe, DecimalPipe, RouterLink],
  selector: 'app-listing-detail',
  styleUrl: './listing-detail.css',
  templateUrl: './listing-detail.html',
})
export class ListingDetail implements OnInit {
  private listingService = inject(ListingService);
  private route = inject(ActivatedRoute);

  listing = signal<Listing | null>(null);
  notFound = signal(false);

  ngOnInit() {
    // Read the id from the address, like /listings/4
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.listingService.getById(id).subscribe({
      next: data => this.listing.set(data),
      error: () => this.notFound.set(true),
    });
  }
}