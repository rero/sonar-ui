// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { DatePipe } from '@angular/common';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { ApplicationConfig, inject, provideAppInitializer, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideOptimus } from '@openng/optimus-ui/config';
import { CoreConfigService, provideCore, withDialogs, withPageTitle, withTranslations } from '@rero/ng-core';

import { environment } from '../environments/environment';
import { AppConfigService } from './app-config.service';
import { APP_LOCALES } from './app-locales';
import { AppTranslateLoader } from './app-translate-loader';
import { routes } from './app.routes';
import { optimusUISonarConfig } from './optimus-ui-config';
import { LanguageValuePipe } from './pipe/language-value.pipe';
import { AppStore } from './store/app.store';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideCore(
      withTranslations({ availableLangs: environment.languages, loader: AppTranslateLoader, locales: APP_LOCALES }),
      withDialogs(),
      withPageTitle(),
    ),
    provideRouter(routes),
    provideOptimus(optimusUISonarConfig),
    provideHttpClient(withXhr()),
    {
      provide: CoreConfigService,
      useClass: AppConfigService,
    },
    provideAppInitializer(() => (inject(AppStore) as InstanceType<typeof AppStore>).load()),
    DatePipe,
    LanguageValuePipe,
  ],
};
