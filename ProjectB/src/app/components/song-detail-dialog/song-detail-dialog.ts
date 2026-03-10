import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { Song } from '../../models/music.interface';

@Component({
    selector: 'app-song-detail-dialog',
    standalone: true,
    imports: [CommonModule, MatDialogModule, MatButtonModule],
    template: `
    <div class="retro-dialog">
      <h2 mat-dialog-title>TRACK_INFO // {{data.song.id | number:'2.0'}}</h2>
      <mat-dialog-content>
        <div class="dialog-grid">
          <img [src]="data.song.coverArt" alt="Cover" class="dialog-cover">
          <div class="dialog-details">
            <p><strong>TITLE:</strong> {{data.song.title}}</p>
            <p><strong>ARTIST:</strong> {{data.song.artist}}</p>
            <p><strong>ALBUM:</strong> {{data.song.album}}</p>
            <p><strong>GENRE:</strong> {{data.song.genre}}</p>
            <p><strong>DURATION:</strong> {{data.song.duration}}</p>
          </div>
        </div>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button mat-dialog-close class="retro-btn">CLOSE_FILE</button>
      </mat-dialog-actions>
    </div>
  `,
    styles: [`
    .retro-dialog {
      background: #000;
      color: var(--text-primary);
      border: 2px solid var(--text-primary);
      padding: 10px;
      font-family: 'Courier New', monospace;
    }
    h2 {
      color: var(--text-accent);
      border-bottom: 1px dashed var(--text-accent);
      padding-bottom: 10px;
    }
    .dialog-grid {
      display: flex;
      gap: 20px;
      margin-top: 20px;
    }
    .dialog-cover {
      width: 100px;
      height: 100px;
      border: 1px solid var(--text-primary);
      filter: grayscale(100%);
    }
    .dialog-details p {
      margin: 5px 0;
      font-size: 0.9em;
    }
    .retro-btn {
      color: #000;
      background: var(--text-primary);
      font-weight: bold;
      border-radius: 0;
    }
  `]
})
export class SongDetailDialog {
    constructor(@Inject(MAT_DIALOG_DATA) public data: { song: Song }) { }
}
