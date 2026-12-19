import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly n = signal(0);
  private readonly food = signal('apple');

  private increment() {
    this.n.update(n => n + 1);
  }

  private results() {
    if (this.n() > 1 && this.n() < 5) {
      return this.n();
    }
    return undefined;
  }
}
