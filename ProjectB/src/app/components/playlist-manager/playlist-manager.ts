import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { Playlist } from '../../models/music.interface';
import { MusicService } from '../../services/music.service';

@Component({
  selector: 'app-playlist-manager',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatListModule, MatIconModule],
  templateUrl: './playlist-manager.html',
  styleUrl: './playlist-manager.css'
})
export class PlaylistManager implements OnInit {
  playlists: Playlist[] = [];
  playlistForm: FormGroup;
  showForm = false;

  constructor(private fb: FormBuilder, private musicService: MusicService) {
    this.playlistForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['']
    });
  }

  ngOnInit() {
    this.musicService.getPlaylists().subscribe(data => this.playlists = data);
  }

  createPlaylist() {
    if (this.playlistForm.valid) {
      const newPlaylist: Playlist = {
        id: Math.floor(Math.random() * 10000),
        name: this.playlistForm.value.name,
        description: this.playlistForm.value.description,
        songIds: [],
        color: this.getRandomColor()
      };
      this.playlists.push(newPlaylist);
      this.playlistForm.reset();
      this.showForm = false;
    }
  }

  getRandomColor(): string {
    const colors = ['#C0C0C0', '#FFD700', '#FF69B4', '#0ABAB5', '#8A2BE2', '#FF4500'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  openPlaylist(playlist: Playlist) {
    console.log('Opening playlist:', playlist.name);
    // Logic to play the playlist or view details would go here.
    // For now, let's just log it.
  }
}
