import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Game } from '../../core/models/game.model';
import { GAMES } from '../../data/games.config';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './support.html',
  styleUrl: './support.css'
})
export class SupportComponent implements OnInit {
  game?: Game;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('gameId');
    this.game = GAMES.find(g => g.id === id);
  }
}