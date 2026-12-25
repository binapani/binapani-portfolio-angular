
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ActivatedRoute,
  RouterLink,
  RouterOutlet
} from '@angular/router';

import { Game } from '../../core/models/game.model';
import { GAMES } from '../../data/games.config';

@Component({
  selector: 'app-game-details',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  templateUrl: './game-details.html',
  styleUrl: './game-details.css'
})
export class GameDetailsComponent implements OnInit {

  game?: Game;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const gameId = params.get('gameId');

      this.game = GAMES.find(
        item => item.id === gameId
      );
    });
  }
}
