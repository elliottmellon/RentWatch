import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AREAS, CURRENT_USER_ID, SaveWatchProfile } from '../../models/watch-profile';
import { Provider } from '../../models/provider';
import { WatchProfileService } from '../../services/watch-profile-service';
import { ProviderService } from '../../services/provider-service';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-watch-profile-form',
  styleUrl: './watch-profile-form.css',
  templateUrl: './watch-profile-form.html',
})
export class WatchProfileForm implements OnInit {
  private watchProfileService = inject(WatchProfileService);
  private providerService = inject(ProviderService);
  private router = inject(Router);

  areas = AREAS;
  providers = signal<Provider[]>([]);
  errorMessage = signal('');

  // The form's data. The fields start empty, and ngModel fills them in as the user types.
  profile = {
    userId: CURRENT_USER_ID,
    providerId: null as number | null,
    area: '',
    maxRent: null as number | null,
    minRooms: 1,
  };

  ngOnInit() {
    this.providerService.getAll().subscribe(data => this.providers.set(data));
  }

  save() {
    this.watchProfileService.create(this.profile as SaveWatchProfile).subscribe({
      next: () => this.router.navigate(['/profiles']),
      error: err => this.errorMessage.set(
        err.error?.message ?? 'Could not save the profile. Please try again.'),
    });
  }
}
