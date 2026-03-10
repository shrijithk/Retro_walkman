import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { RetroSlider } from '../retro-slider/retro-slider';
import { Visualizer } from '../visualizer/visualizer';
import { AudioService } from '../../services/audio.service';
import { Song } from '../../models/music.interface';

@Component({
  selector: 'app-song-player',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, FormsModule, RetroSlider, Visualizer],
  templateUrl: './song-player.html',
  styleUrl: './song-player.css'
})
export class SongPlayer implements OnInit {
  currentSong: Song | null = null;
  isPlaying = false;
  currentTime = 0;
  duration = 0;
  volume = 1;

  constructor(public audioService: AudioService) { }

  ngOnInit() {
    this.audioService.currentSong$.subscribe(song => this.currentSong = song);
    this.audioService.isPlaying$.subscribe(playing => this.isPlaying = playing);
    this.audioService.currentTime$.subscribe(time => this.currentTime = time);
    this.audioService.duration$.subscribe(duration => this.duration = duration);
  }

  togglePlay() {
    this.audioService.togglePlay();
  }

  onSeek(event: Event) {
    const input = event.target as HTMLInputElement;
    this.audioService.seekTo(Number(input.value));
  }

  onVolumeChange(event: Event) { // MatSlider change
    // MatSlider works differently. Let's use standard input range or MatSlider with ngModel
  }

  // MatSlider emits (input) or (valueChange)
  onVolumeInput(value: number) {
    this.audioService.setVolume(value);
  }

  onSeekInput(value: number) {
    this.audioService.seekTo(value);
  }

  formatTime(time: number): string {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }
}
