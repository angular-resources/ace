import { Component, input } from '@angular/core';

@Component({
  selector: 'app-name',
  template: `
    <header>Hello {{ name() || 'Random Citizen' }}!</header>
    <p>I am a sample component.</p>
  `,
})
export class NameComponent {
  public readonly name = input<string>();
}
