import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MusicService } from '../../services/music.service';

import { SongList } from './song-list';

describe('SongList', () => {
  let component: SongList;
  let fixture: ComponentFixture<SongList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SongList],
      providers: [
        { provide: MusicService, useValue: { getSongs: () => of([]), getPlaylists: () => of([]) } }
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(SongList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
