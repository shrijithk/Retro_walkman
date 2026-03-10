import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Song } from '../models/music.interface';

@Injectable({
    providedIn: 'root'
})
export class AudioService {
    private audio = new Audio();
    private currentSongSubject = new BehaviorSubject<Song | null>(null);
    private isPlayingSubject = new BehaviorSubject<boolean>(false);
    private currentTimeSubject = new BehaviorSubject<number>(0);
    private durationSubject = new BehaviorSubject<number>(0);

    constructor() {
        this.audio.ontimeupdate = () => {
            this.currentTimeSubject.next(this.audio.currentTime);
        };
        this.audio.onloadedmetadata = () => {
            this.durationSubject.next(this.audio.duration);
        };
        this.audio.onended = () => {
            this.isPlayingSubject.next(false);
            this.currentTimeSubject.next(0);
        };
    }

    playSong(song: Song) {
        if (this.currentSongSubject.value?.id === song.id) {
            this.togglePlay();
            return;
        }
        this.audio.src = song.url;
        this.audio.load();
        this.currentSongSubject.next(song);
        this.audio.play();
        this.isPlayingSubject.next(true);
    }

    togglePlay() {
        if (this.currentSongSubject.value) {
            if (this.audio.paused) {
                this.audio.play();
                this.isPlayingSubject.next(true);
            } else {
                this.audio.pause();
                this.isPlayingSubject.next(false);
            }
        }
    }

    seekTo(seconds: number) {
        this.audio.currentTime = seconds;
    }

    setVolume(volume: number) {
        this.audio.volume = volume;
    }

    get currentSong$(): Observable<Song | null> {
        return this.currentSongSubject.asObservable();
    }

    get isPlaying$(): Observable<boolean> {
        return this.isPlayingSubject.asObservable();
    }

    get currentTime$(): Observable<number> {
        return this.currentTimeSubject.asObservable();
    }

    get duration$(): Observable<number> {
        return this.durationSubject.asObservable();
    }

    // Combined state for visualizer
    get playerState$(): Observable<{ isPlaying: boolean }> {
        return new Observable(observer => {
            this.isPlayingSubject.subscribe(isPlaying => {
                observer.next({ isPlaying });
            });
        });
    }
}
