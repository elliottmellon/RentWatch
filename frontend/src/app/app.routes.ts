import { WatchProfileForm } from './components/watch-profile-form/watch-profile-form';
import { Routes } from '@angular/router';
import { ListingList } from './components/listing-list/listing-list';
import { WatchProfileList } from './components/watch-profile-list/watch-profile-list';
import { MatchList } from './components/match-list/match-list';

export const routes: Routes = [
  { path: '', redirectTo: 'listings', pathMatch: 'full' },
  { path: 'listings', component: ListingList },
  { path: 'profiles', component: WatchProfileList },
  { path: 'profiles/new', component: WatchProfileForm },
  { path: 'profiles/:id/edit', component: WatchProfileForm },
  { path: 'matches', component: MatchList },
];
