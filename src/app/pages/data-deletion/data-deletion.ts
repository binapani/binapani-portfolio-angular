import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Game } from '../../core/models/game.model';
import { GAMES } from '../../data/games.config';

@Component({
  selector: 'app-data-deletion',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './data-deletion.html',
  styleUrl: './data-deletion.css'
})
export class DataDeletionComponent implements OnInit {
  game?: Game;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('gameId');
    this.game = GAMES.find(g => g.id === id);
  }
}