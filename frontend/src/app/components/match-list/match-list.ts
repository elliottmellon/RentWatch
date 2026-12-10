import { Component, OnInit, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Match } from '../../models/match';
import { CURRENT_USER_ID } from '../../models/watch-profile';
import { MatchService } from '../../services/match-service';

@Component({
  imports: [DecimalPipe, RouterLink],
  selector: 'app-match-list',
  styleUrl: './match-list.css',
  templateUrl: './match-list.html',
})
export class MatchList implements OnInit {
  private matchService = inject(MatchService);

  matches = signal<Match[]>([]);

  ngOnInit() {
    this.matchService.getByUser(CURRENT_USER_ID).subscribe(data => {
      this.matches.set(data);
    });
  }
}
