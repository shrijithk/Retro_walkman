import { Pipe, PipeTransform } from '@angular/core';
import { Song } from '../models/music.interface';

@Pipe({
    name: 'genreFilter',
    standalone: true
})
export class GenreFilterPipe implements PipeTransform {
    transform(songs: Song[], genre: string): Song[] {
        if (!songs || !genre || genre === 'All') {
            return songs;
        }
        return songs.filter(song => song.genre === genre);
    }
}
