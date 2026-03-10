export interface Song {
    id: number;
    title: string;
    artist: string;
    album: string;
    duration: string; // "mm:ss" format
    genre: string;
    coverArt: string;
    url: string;
}

export interface Artist {
    id: number;
    name: string;
    bio?: string;
    spotifyUrl?: string; // Link to external platform
    image?: string;
    topTracks?: number[]; // Array of Song IDs
}

export interface Album {
    id: number;
    title: string;
    artist: string;
    coverArt: string;
    year: number;
    songs: number[]; // Array of Song IDs
}

export interface Playlist {
    id: number;
    name: string;
    description?: string;
    songIds: number[] | string[];
    color?: string; // For the spine/cassette color
    texture?: 'plastic' | 'paper' | 'glossy';
}
