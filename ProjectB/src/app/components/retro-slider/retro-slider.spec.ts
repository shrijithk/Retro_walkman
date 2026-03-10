import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RetroSlider } from './retro-slider';

describe('RetroSlider', () => {
  let component: RetroSlider;
  let fixture: ComponentFixture<RetroSlider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RetroSlider]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RetroSlider);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
