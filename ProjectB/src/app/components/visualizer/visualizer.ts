import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from '../../services/audio.service';

@Component({
  selector: 'app-visualizer',
  standalone: true,
  imports: [CommonModule],
  template: `<canvas #canvas></canvas>`,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    canvas {
      width: 100%;
      height: 100%;
      display: block;
    }
  `]
})
export class Visualizer implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private ctx: CanvasRenderingContext2D | null = null;
  private animationFrameId: number = 0;
  private dataArray: Uint8Array = new Uint8Array(0);

  constructor(private audioService: AudioService) { }

  ngAfterViewInit() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d');

    // Resize observer to handle responsiveness
    const resizeObserver = new ResizeObserver(() => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    });
    resizeObserver.observe(canvas);

    // Connect to AudioService's analyser if available (Simulating for now if direct access isn't exposed yet)
    // For this demo, we'll simulate "stenograph" waves based on playback state
    this.audioService.playerState$.subscribe(state => {
      if (state.isPlaying) {
        this.startAnimation();
      } else {
        this.stopAnimation();
        this.clearCanvas();
        this.drawLine(); // Draw flat line when paused
      }
    });

    // Initial flat line
    this.drawLine();
  }

  ngOnDestroy() {
    this.stopAnimation();
  }

  startAnimation() {
    if (this.animationFrameId) return;
    this.animate();
  }

  stopAnimation() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = 0;
    }
  }

  animate() {
    if (!this.ctx) return;
    const canvas = this.canvasRef.nativeElement;
    const width = canvas.width;
    const height = canvas.height;

    // Get Styles
    const computedStyle = getComputedStyle(document.body);
    const visColor = computedStyle.getPropertyValue('--vis-color').trim() || '#00ff00';

    this.ctx.clearRect(0, 0, width, height);
    this.ctx.lineWidth = 2;
    this.ctx.strokeStyle = visColor;
    this.ctx.beginPath();

    const sliceWidth = width / 100;
    let x = 0;

    for (let i = 0; i < 100; i++) {
      // Pseudo-random "Stenograph" wave
      const v = Math.random() * 0.5 + 0.5; // Random variation
      const y = (v * height) / 2; // Center-ish

      // Smooth sine wave mixed with noise
      const time = Date.now() / 200;
      const offset = Math.sin(time + i * 0.1) * (height / 3);

      if (i === 0) {
        this.ctx.moveTo(x, height / 2 + offset);
      } else {
        this.ctx.lineTo(x, height / 2 + offset);
      }

      x += sliceWidth;
    }

    this.ctx.stroke();
    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  clearCanvas() {
    if (!this.ctx) return;
    const canvas = this.canvasRef.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  drawLine() {
    if (!this.ctx) return;
    const canvas = this.canvasRef.nativeElement;
    const width = canvas.width;
    const height = canvas.height;
    const computedStyle = getComputedStyle(document.body);
    const visColor = computedStyle.getPropertyValue('--vis-color').trim() || '#00ff00';

    this.ctx.beginPath();
    this.ctx.strokeStyle = visColor;
    this.ctx.lineWidth = 2;
    this.ctx.moveTo(0, height / 2);
    this.ctx.lineTo(width, height / 2);
    this.ctx.stroke();
  }
}
