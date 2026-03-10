import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Visualizer } from './visualizer';

describe('Visualizer', () => {
  let component: Visualizer;
  let fixture: ComponentFixture<Visualizer>;

  beforeAll(() => {
    Object.defineProperty(window, 'ResizeObserver', {
      writable: true,
      value: class {
        observe() { }
        unobserve() { }
        disconnect() { }
      }
    });
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Visualizer]
    })
      .compileComponents();

    fixture = TestBed.createComponent(Visualizer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
