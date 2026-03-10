import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { MusicService } from '../../services/music.service';

import { ArtistDetail } from './artist-detail';

describe('ArtistDetail', () => {
  let component: ArtistDetail;
  let fixture: ComponentFixture<ArtistDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtistDetail],
      providers: [
        provideRouter([]),
        { provide: MusicService, useValue: { getArtistById: () => of({ id: 1, name: 'Mock Artist', topTracks: [] }), getSongs: () => of([]) } }
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ArtistDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
