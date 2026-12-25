import { ApplicationConfig } from '@angular/core';
import {
  provideRouter,
  withHashLocation,
  withRouterConfig
} from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      withHashLocation(),
      withRouterConfig({ paramsInheritanceStrategy: 'always' })
    )
  ]
};