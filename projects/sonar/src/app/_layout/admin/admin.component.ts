// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { HttpClient } from '@angular/common/http';
import { Component, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { MenuItem } from '@openng/optimus-ui/api';
import { Bind } from '@openng/optimus-ui/bind';
import { Menubar } from '@openng/optimus-ui/menubar';
import { Message } from '@openng/optimus-ui/message';
import { CoreLocaleService } from '@rero/ng-core';
import { NgxSpinnerService } from 'ngx-spinner';
import { filter } from 'rxjs/operators';

import { User } from '../../models';
import { AppStore, AppStoreType } from '../../store/app.store';

@Component({
  selector: 'sonar-layout-admin',
  templateUrl: './admin.component.html',
  imports: [RouterLink, Bind, Menubar, RouterOutlet, Message, TranslocoPipe],
})
export class AdminComponent {
  private readonly spinner = inject(NgxSpinnerService);
  private readonly store = inject(AppStore) as AppStoreType;
  private readonly httpClient = inject(HttpClient);
  private readonly transloco = inject(TranslocoService);
  private readonly localeService = inject(CoreLocaleService);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  user = signal<User | null>(null);
  ready = signal(false);
  hideHeader = signal(false);
  items = signal<MenuItem[]>([]);
  userItems = signal<MenuItem[]>([]);

  constructor() {
    this.spinner.show();

    toObservable(this.store.user)
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (user) => {
          if (user !== null) {
            this.user.set(user);
            this.spinner.hide();
            this.ready.set(true);
          }
        },
        complete: () => {
          this.spinner.hide();
          this.ready.set(true);
        },
      });

    this.router.events
      .pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        let route = this.activatedRoute;
        while (route.firstChild) {
          route = route.firstChild;
        }
        this.hideHeader.set(route.snapshot.data['hideHeader'] === true);
      });

    // Runs again on a language change, once its translations are loaded.
    effect(() => {
      const lang = this.localeService.lang();
      if (this.user()) {
        this.setMenus(lang);
      }
    });
  }

  private setMenus(lang: string): void {
    const user = this.user();
    if (!user) {
      return;
    }
    const isDedicated = this.store.isDedicatedOrganisation();
    const availableLanguages = this.store.availableLanguages();

    this.items.set([
      {
        label: this.transloco.translate('SONAR Administration'),
        icon: 'fa-solid fa-gear',
        visible: user.is_admin,
        items: [
          {
            label: this.transloco.translate('Collections'),
            icon: 'fa-solid fa-layer-group',
            routerLink: ['/records/collections'],
            visible: isDedicated,
          },
          {
            label: this.transloco.translate('Organisations'),
            icon: 'fa-solid fa-building-columns',
            routerLink: ['/records/organisations'],
          },
          {
            label: this.transloco.translate('Subdivisions'),
            icon: 'fa-solid fa-sitemap',
            routerLink: ['/records/subdivisions'],
            visible: isDedicated,
          },
          { label: this.transloco.translate('Users'), icon: 'fa-solid fa-users', routerLink: ['/records/users'] },
        ],
      },
      {
        label: this.transloco.translate('Documents'),
        icon: 'fa-solid fa-file-lines',
        routerLink: ['/records', 'documents'],
        visible: user.is_moderator,
      },
      {
        label: this.transloco.translate('Research projects'),
        icon: 'fa-solid fa-chart-gantt',
        routerLink: ['/records', 'projects'],
        visible: user.is_submitter,
      },
      {
        label: this.transloco.translate('Deposits'),
        icon: 'fa-solid fa-file-arrow-up',
        visible: user.is_submitter,
        items: [
          {
            label: this.transloco.translate('Deposit a publication'),
            icon: 'fa-solid fa-file-circle-plus',
            routerLink: ['/deposit', 'create'],
          },
          {
            label: this.transloco.translate('Deposits'),
            icon: 'fa-solid fa-list-check',
            routerLink: ['/records', 'deposits'],
          },
        ],
      },
      { separator: true },
    ]);

    this.userItems.set([
      {
        label: `${user.last_name}, ${user.first_name}`,
        icon: 'fa-solid fa-user',
        items: [
          {
            label: this.transloco.translate('Public interface'),
            icon: 'fa-solid fa-users',
            url: this.store.publicInterfaceLink(),
            target: 'public',
          },
          {
            label: this.transloco.translate('Profile'),
            icon: 'fa-solid fa-address-card',
            url: '/users/profile',
            target: '_self',
          },
          {
            label: this.transloco.translate('Super administration'),
            icon: 'fa-solid fa-screwdriver-wrench',
            url: '/admin',
            visible: user.is_superuser,
            target: 'admin',
          },
          {
            label: this.transloco.translate('Logout'),
            icon: 'fa-solid fa-right-from-bracket',
            url: '/logout',
            target: '_self',
          },
        ],
      },
      {
        label: lang.toUpperCase(),
        icon: 'fa-solid fa-language',
        items: availableLanguages.map((language) => ({
          label: this.transloco.translate(language.name),
          styleClass: lang === language.code ? 'ui:font-bold' : '',
          command: () => this.changeLanguage(language.code),
        })),
      },
    ]);
  }

  private changeLanguage(languageCode: string): void {
    this.transloco.setActiveLang(languageCode);
    this.httpClient.get(`/lang/${languageCode}`, { responseType: 'text' }).subscribe();
  }
}
