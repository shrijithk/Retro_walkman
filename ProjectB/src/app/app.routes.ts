import { Routes } from '@angular/router';
import { SongList } from './components/song-list/song-list';
import { ArtistList } from './components/artist-list/artist-list';
import { PlaylistManager } from './components/playlist-manager/playlist-manager';
import { SongPlayer } from './components/song-player/song-player';
import { ArtistDetail } from './components/artist-detail/artist-detail';
import { About } from './components/about/about';

export const routes: Routes = [
    { path: '', redirectTo: 'songs', pathMatch: 'full' },
    { path: 'songs', component: SongList, title: 'Songs' },
    { path: 'artists', component: ArtistList, title: 'Artists' },
    { path: 'artists/:id', component: ArtistDetail, title: 'Artist Detail' },
    { path: 'playlists', component: PlaylistManager, title: 'Playlists' },
    { path: 'about', component: About, title: 'Manual' },
    { path: 'now-playing', component: SongPlayer, title: 'Now Playing' }
];
