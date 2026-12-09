import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-listing-list',
  styleUrl: './listing-list.css',
  templateUrl: './listing-list.html',
})
export class ListingList {  
  listings = 
  [
    { address: 'Gammel Kongevej 112, 3. tv', area: 'Frederiksberg', rent: 12500, rooms: 2 },
    { address: 'Nørrebrogade 45, 2. th', area: 'Nørrebro', rent: 9800, rooms: 1 },
    { address: 'Østerbrogade 88, 4. tv', area: 'Østerbro', rent: 15200, rooms: 3 },
  ];
}
