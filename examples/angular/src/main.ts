import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { CounterComponent } from './Counter';

bootstrapApplication(CounterComponent).catch((error: unknown) => console.error(error));
