import { Directive, model } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '[style.backgroundColor]': 'getBackgroundColor()',
  },
})
export class HighlightDirective {
  public readonly color = model('var(--ace-highlight-color)');

  private getBackgroundColor() {
    return this.color();
  }
}
