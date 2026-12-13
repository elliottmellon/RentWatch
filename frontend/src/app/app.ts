import { Component, OnInit, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { MatchService } from './services/match-service';
import { CURRENT_USER_ID } from './models/watch-profile';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private matchService = inject(MatchService);
  private router = inject(Router);

  // Number of flats that currently match the user's watch profiles,
  // shown as a badge on "My matches".
  matchCount = signal(0);

  ngOnInit(): void {
    this.loadMatchCount();
    // Reload after every page change, so creating, editing or deleting
    // a profile updates the badge straight away.
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.loadMatchCount());
  }

  private loadMatchCount(): void {
    this.matchService.getByUser(CURRENT_USER_ID).subscribe({
      next: matches => this.matchCount.set(matches.length),
      error: () => this.matchCount.set(0),
    });
  }
}
