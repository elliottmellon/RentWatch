import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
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
  private route = inject(ActivatedRoute);

  areas = AREAS;
  providers = signal<Provider[]>([]);
  errorMessage = signal('');
  title = signal('New watch profile');

  // The id of the profile we are editing, or null when creating a new one.
  editId: number | null = null;

  // The form's data. The fields start empty, and ngModel fills them in as the user types.
  profile = {
    id: undefined as number | undefined,
    userId: CURRENT_USER_ID,
    providerId: null as number | null,
    area: '',
    maxRent: null as number | null,
    minRooms: 1,
  };

  ngOnInit() {
    this.providerService.getAll().subscribe(data => this.providers.set(data));

    // Is there an id in the address, like /profiles/4/edit? Then we are editing.
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = Number(id);
      this.watchProfileService.getById(this.editId).subscribe(p => {
        this.profile = {
          id: p.id,
          userId: p.userId,
          providerId: p.providerId,
          area: p.area,
          maxRent: p.maxRent,
          minRooms: p.minRooms,
        };
        this.title.set('Edit watch profile');
      });
    }
  }

  save() {
    // Editing sends PUT (update), creating sends POST (create).
    const request = this.editId
      ? this.watchProfileService.update(this.profile as SaveWatchProfile)
      : this.watchProfileService.create(this.profile as SaveWatchProfile);

    request.subscribe({
      next: () => this.router.navigate(['/profiles']),
      error: err => this.errorMessage.set(
        err.error?.message ?? 'Could not save the profile. Please try again.'),
    });
  }
}
