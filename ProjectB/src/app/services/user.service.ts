import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private favoritesSubject = new BehaviorSubject<number[]>([]); // Song IDs

    constructor(private snackBar: MatSnackBar) { }

    get favorites$() {
        return this.favoritesSubject.asObservable();
    }

    toggleFavorite(songId: number) {
        const current = this.favoritesSubject.value;
        let message = '';
        if (current.includes(songId)) {
            this.favoritesSubject.next(current.filter(id => id !== songId));
            message = '>> TRACK REMOVED FROM MEMORY';
        } else {
            this.favoritesSubject.next([...current, songId]);
            message = '>> TRACK SAVED TO MEMORY';
        }

        this.snackBar.open(message, 'ACK', {
            duration: 2000,
            panelClass: ['retro-snack']
        });
    }

    isFavorite(songId: number): boolean {
        return this.favoritesSubject.value.includes(songId);
    }
}
