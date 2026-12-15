// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { inject, Pipe, PipeTransform } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

/**
 * Return the value of source array, corresponding of given language.
 */
@Pipe({ name: 'languageValue' })
export class LanguageValuePipe implements PipeTransform {
  private transloco: TranslocoService = inject(TranslocoService);

  transform(value: Record<string, string>[], ...args: string[]): Observable<string> {
    if (!value || value.length === 0) {
      return of('');
    }

    if (!args[0]) {
      args[0] = 'value';
    }

    if (!args[1]) {
      args[1] = 'language';
    }

    const languageMap = {
      fr: 'fre',
      en: 'eng',
      de: 'ger',
      it: 'ita',
    };

    // langChanges$ starts with the active language.
    return this.transloco.langChanges$.pipe(
      map((lang: string) => {
        if (!languageMap[lang]) {
          return value[0][args[0]];
        }

        const itemFound = value.find((element) => element[args[1]] === languageMap[lang]);

        if (itemFound) {
          return itemFound[args[0]];
        }

        return value[0][args[0]];
      }),
    );
  }
}
