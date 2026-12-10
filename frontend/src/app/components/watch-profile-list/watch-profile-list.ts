import { Component, OnInit, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CURRENT_USER_ID, WatchProfile } from '../../models/watch-profile';
import { WatchProfileService } from '../../services/watch-profile-service';

@Component({
  imports: [DecimalPipe, RouterLink],
  selector: 'app-watch-profile-list',
  styleUrl: './watch-profile-list.css',
  templateUrl: './watch-profile-list.html',
})
export class WatchProfileList implements OnInit {
  private watchProfileService = inject(WatchProfileService);

  profiles = signal<WatchProfile[]>([]);

  ngOnInit() {
    this.watchProfileService.getByUser(CURRENT_USER_ID).subscribe(data => {
      this.profiles.set(data);
    });
  }

  deleteProfile(profile: WatchProfile) {
    if (!confirm(`Delete your watch profile for ${profile.area}?`)) {
      return;
    }

    this.watchProfileService.delete(profile.id).subscribe(() => {
      // Remove the deleted profile from the list on the page.
      this.profiles.update(list => list.filter(p => p.id !== profile.id));
    });
  }
}