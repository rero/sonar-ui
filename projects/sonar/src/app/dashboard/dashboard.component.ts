// SPDX-FileCopyrightText: Fondation RERO+
// SPDX-License-Identifier: AGPL-3.0-or-later
import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

/**
 * Dashboard page
 */
@Component({
  selector: 'sonar-dashboard',
  templateUrl: './dashboard.component.html',
  imports: [TranslocoPipe],
})
export class DashboardComponent {}
