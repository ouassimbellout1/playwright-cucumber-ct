import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { ButtonComponent } from './Button';

bootstrapApplication(ButtonComponent).catch((error: unknown) => console.error(error));
