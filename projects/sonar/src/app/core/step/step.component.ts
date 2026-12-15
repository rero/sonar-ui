// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { Component, computed, inject, input, Signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { MenuItem } from '@openng/optimus-ui/api';
import { Bind } from '@openng/optimus-ui/bind';
import { Divider } from '@openng/optimus-ui/divider';
import { Steps } from '@openng/optimus-ui/steps';
import { CoreLocaleService } from '@rero/ng-core';

@Component({
  selector: 'sonar-deposit-step',
  templateUrl: './step.component.html',
  imports: [Steps, Bind, Divider],
})
export class StepComponent {
  private transloco: TranslocoService = inject(TranslocoService);
  private localeService = inject(CoreLocaleService);

  /** Current max step, no link available for next steps. */
  maxStep = input.required<string>();

  /** Array of step for deposit process */
  steps = input.required<string[]>();

  items: Signal<MenuItem[]> = computed(() => this.getItems());

  getItems() {
    let disabled = false;
    // Translate again once the translations of a new language are loaded.
    this.localeService.lang();
    return this.steps().map((item: string): MenuItem => {
      const data = {
        label: this.transloco.translate(`step_${item}`),
        routerLink: ['..', item],
        disabled,
      };
      if (this.maxStep() === item) {
        disabled = true;
      }
      return data;
    });
  }
}
