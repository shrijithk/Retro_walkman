import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { Artist } from '../../models/music.interface';
import { MusicService } from '../../services/music.service';

@Component({
  selector: 'app-artist-list',
  standalone: true,
  imports: [CommonModule, MatListModule, MatIconModule, RouterLink],
  templateUrl: './artist-list.html',
  styleUrl: './artist-list.css'
})
export class ArtistList implements OnInit {
  artists$!: Observable<Artist[]>;
  constructor(private musicService: MusicService) { }
  ngOnInit() {
    this.artists$ = this.musicService.getArtists();
  }
}
