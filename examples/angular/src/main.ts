import 'zone.js';
import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  template: '<button type="button" (click)="increment()">Count: {{ count() }}</button>',
})
class CounterComponent {
  readonly count = signal(0);

  increment() {
    this.count.update((value) => value + 1);
  }
}

bootstrapApplication(CounterComponent).catch((error: unknown) => console.error(error));
