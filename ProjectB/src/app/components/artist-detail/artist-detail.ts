import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Artist, Song } from '../../models/music.interface';
import { MusicService } from '../../services/music.service';
import { AudioService } from '../../services/audio.service';
import { Observable, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-artist-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatListModule, MatIconModule, MatButtonModule, RouterLink],
  templateUrl: './artist-detail.html',
  styleUrl: './artist-detail.css'
})
export class ArtistDetail implements OnInit {
  artist$!: Observable<Artist>;
  topTracks$!: Observable<Song[]>;

  constructor(
    private route: ActivatedRoute,
    private musicService: MusicService,
    private audioService: AudioService
  ) { }

  ngOnInit() {
    this.artist$ = this.route.paramMap.pipe(
      map(params => Number(params.get('id'))),
      switchMap(id => this.musicService.getArtistById(id))
    );

    this.topTracks$ = this.artist$.pipe(
      switchMap(artist => {
        if (!artist || !artist.topTracks) return of([]);
        return this.musicService.getSongs().pipe(
          map(songs => songs.filter(s => artist.topTracks!.includes(s.id)))
        );
      })
    );
  }

  play(song: Song) {
    this.audioService.playSong(song);
  }
}
