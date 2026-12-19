import { ChangeDetectionStrategy, Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

interface IColor {
  code: string;
  display: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private version = 'Beta';
  private person = '';
  private favoriteColor = 'Blue';
  private show = false;

  private colors: IColor[] = [
    {
      code: 'Blue',
      display: 'Blue ish',
    },
    {
      code: 'Red',
      display: 'Red ish',
    },
    {
      code: 'Green',
      display: 'Green ish',
    },
  ];
}
