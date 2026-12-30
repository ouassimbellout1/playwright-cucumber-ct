import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: '<button type="button" (click)="increment()">{{ count() }}</button>',
})
export class ButtonComponent {
  readonly count = signal(4);

  increment(): void {
    this.count.update((value) => value + 2);
  }
}
