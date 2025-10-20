import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withViewTransitions } from '@angular/router';
import { provideHttpClient, withInterceptors, withFetch } from '@angular/common/http';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideStorage, getStorage } from '@angular/fire/storage';
// Si usaras analytics: import { provideAnalytics, getAnalytics, ScreenTrackingService, UserTrackingService } from '@angular/fire/analytics';

import { routes } from './app.routes';
import { environment } from '#env/environment';
import { authInterceptor, errorInterceptor } from '#core/interceptors';
import { WISHLIST_PROVIDERS } from './features/wishlist/wishlist.providers';

// 👇 IMPORTA tu implementación real
import { AuthRepositoryImpl } from './features/auth/infrastructure/repositories/auth.repository.impl';

import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { MAT_SNACK_BAR_DEFAULT_OPTIONS } from '@angular/material/snack-bar';
import { MAT_DATE_LOCALE } from '@angular/material/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),

    // Router
    provideRouter(routes, withComponentInputBinding(), withViewTransitions()),

    // HTTP
    provideHttpClient(withFetch(), withInterceptors([authInterceptor, errorInterceptor])),

    // Angular (hydration/animations)
    provideClientHydration(),
    provideAnimationsAsync(),

    // ✅ Firebase: una sola inicialización y un solo provider por servicio
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideStorage(() => getStorage()),
    // Si quieres Analytics y tienes measurementId en environment:
    // provideAnalytics(() => getAnalytics()),
    // ScreenTrackingService,
    // UserTrackingService,

    // Otros providers de tu app
    ...WISHLIST_PROVIDERS,

    // Material defaults
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: { appearance: 'outline', floatLabel: 'auto', subscriptSizing: 'fixed' }
    },
    {
      provide: MAT_SNACK_BAR_DEFAULT_OPTIONS,
      useValue: { duration: 3000, horizontalPosition: 'end', verticalPosition: 'bottom' }
    },
    { provide: MAT_DATE_LOCALE, useValue: 'es-MX' },

    // Repositorios
    { provide: 'AuthRepositoryPort', useClass: AuthRepositoryImpl },
  ]
};
