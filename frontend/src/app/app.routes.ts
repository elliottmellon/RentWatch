import { Routes } from '@angular/router';
import { ListingList } from './components/listing-list/listing-list';
import { ListingDetail } from './components/listing-detail/listing-detail';
import { WatchProfileList } from './components/watch-profile-list/watch-profile-list';
import { WatchProfileForm } from './components/watch-profile-form/watch-profile-form';
import { MatchList } from './components/match-list/match-list';

export const routes: Routes = [
  { path: '', redirectTo: 'listings', pathMatch: 'full' },
  { path: 'listings', component: ListingList },
  { path: 'listings/:id', component: ListingDetail },
  { path: 'profiles', component: WatchProfileList },
  { path: 'profiles/new', component: WatchProfileForm },
  { path: 'profiles/:id/edit', component: WatchProfileForm },
  { path: 'matches', component: MatchList },
];