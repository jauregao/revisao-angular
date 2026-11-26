import { InjectionToken } from '@angular/core';

// Endereço base da API. Quem precisar dele pede com inject(API_URL).
// Para trocar de ambiente, basta fornecer outro valor em app.config.ts:
//   { provide: API_URL, useValue: 'https://minha-api.com' }
export const API_URL = new InjectionToken<string>('API_URL', {
  providedIn: 'root',
  factory: () => 'http://localhost:3000',
});
