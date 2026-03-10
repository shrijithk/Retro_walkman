import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
    selector: '[appHighlightLine]',
    standalone: true
})
export class HighlightLineDirective implements OnChanges {
    @Input('appHighlightLine') isHighlighted = false;

    constructor(private el: ElementRef, private renderer: Renderer2) { }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['isHighlighted']) {
            if (this.isHighlighted) {
                this.renderer.addClass(this.el.nativeElement, 'neon-active-row');
                this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 0 10px var(--text-accent)');
                this.renderer.setStyle(this.el.nativeElement, 'border-left', '4px solid var(--text-accent)');
            } else {
                this.renderer.removeClass(this.el.nativeElement, 'neon-active-row');
                this.renderer.removeStyle(this.el.nativeElement, 'box-shadow');
                this.renderer.removeStyle(this.el.nativeElement, 'border-left');
            }
        }
    }
}
