import { provideForms } from '@angular/forms';

export const appConfig = {
  providers: [
    provideForms(),
    // ...outros providers
  ]
};