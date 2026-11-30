import { Routes } from '@angular/router';
import { RadioUi } from './radio/radio-ui/radio-ui';
import { Information } from './radio/information/information';

export const routes: Routes = [
  {path: "", component: RadioUi},
  {path: "information/:id", component: Information}
];
