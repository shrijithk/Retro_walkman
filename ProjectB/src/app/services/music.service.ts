import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Song, Artist, Album, Playlist } from '../models/music.interface';

@Injectable({
    providedIn: 'root'
})
export class MusicService {
    private apiUrl = 'http://localhost:3000';

    constructor(private http: HttpClient) { }

    getSongs(): Observable<Song[]> {
        return this.http.get<Song[]>(`${this.apiUrl}/songs`);
    }

    getArtists(): Observable<Artist[]> {
        return this.http.get<Artist[]>(`${this.apiUrl}/artists`);
    }

    getPlaylists(): Observable<Playlist[]> {
        return this.http.get<Playlist[]>(`${this.apiUrl}/playlists`);
    }

    getArtistById(id: number): Observable<Artist> {
        return this.http.get<Artist>(`${this.apiUrl}/artists/${id}`);
    }
}
