import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { PlaylistManager } from '../playlist-manager/playlist-manager';
import { Song } from '../../models/music.interface';
import { MusicService } from '../../services/music.service';
import { AudioService } from '../../services/audio.service';
import { UserService } from '../../services/user.service';
import { HighlightLineDirective } from '../../directives/highlight-line.directive';
import { GenreFilterPipe } from '../../pipes/genre-filter.pipe';
import { FormsModule } from '@angular/forms';
import { SongDetailDialog } from '../song-detail-dialog/song-detail-dialog';

@Component({
  selector: 'app-song-list',
  standalone: true,
  imports: [CommonModule, MatListModule, MatIconModule, MatButtonModule, MatTabsModule, MatDialogModule, PlaylistManager, FormsModule, HighlightLineDirective, GenreFilterPipe],
  templateUrl: './song-list.html',
  styleUrl: './song-list.css'
})
export class SongList implements OnInit {
  songs: Song[] = [];
  selectedGenre: string = 'All';
  genres: string[] = ['All', 'Grunge', 'Hip Hop', 'Pop Rock', 'Alt Rock', 'Synthpop', 'Indie Folk'];

  constructor(
    private musicService: MusicService,
    public audioService: AudioService,
    public userService: UserService,
    private dialog: MatDialog
  ) { }

  openDetails(song: Song, event: Event) {
    event.stopPropagation();
    this.dialog.open(SongDetailDialog, {
      data: { song },
      width: '400px',
      panelClass: 'retro-dialog-container'
    });
  }

  ngOnInit() {
    this.musicService.getSongs().subscribe(songs => {
      this.songs = songs;
    });
  }

  play(song: Song) {
    this.audioService.playSong(song);
  }

  toggleFav(songId: number, event: Event) {
    event.stopPropagation();
    this.userService.toggleFavorite(songId);
  }
}
