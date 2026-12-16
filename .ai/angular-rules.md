# Angular Rules

Framework version: Angular 22

## Core rules

- Use standalone components only. Standalone is the default since
  Angular 19 — do not set `standalone: true` explicitly, and never set
  `standalone: false`.
- Do not introduce NgModules.
- Prefer Angular Signals for local state.
- Avoid RxJS when Signals are sufficient.
- Use explicit TypeScript types.

## Component design

- Components must remain small and focused on UI.
- Business logic should not live inside components.
- Move reusable logic to services or pure functions.

## Change detection

- OnPush is the default change detection strategy since Angular 22. Do not
  set `changeDetection: ChangeDetectionStrategy.OnPush` on new components;
  the existing explicit ones can stay.

## Dependency injection

- Use `inject()`, not constructor parameters.
- Avoid unnecessary services; prefer simple utility functions when Angular
  DI is not needed.
- Use `@Service()` instead of `@Injectable({ providedIn: 'root' })` for new
  root-provided services (available since Angular 22).
- Use `@Service({ autoProvided: false })` instead of a bare `@Injectable()`
  for services that must be registered in a `providers` array.

## Templates

- Use the control flow syntax: `@if`, `@for`, `@switch`. Do not introduce
  `*ngIf`, `*ngFor` or `*ngSwitch`.
- Translate with the Transloco pipe, `{{ 'Key' | transloco }}` or
  `[label]="'Key' | transloco"` (import `TranslocoPipe`), and in code with
  `TranslocoService.translate()` or `selectTranslate()`.
- `translate()` is not reactive: a `computed()` or `effect()` that
  translates reads `CoreLocaleService.lang()` (`@rero/ng-core`), the
  language once its translations are loaded. Never react to `langChanges$`
  alone, it emits before the loading.
- Mark a key translated at runtime only (a route title, a sort label, a key
  in a constant) for the extraction with the `_()` marker of ng-core,
  `title: _('Key')`, imported from `@rero/ng-core`, as in ng-core. Not with
  `marker()` of the keys manager: `scripts/extract-messages.mjs` imports it
  in its copy of the sources only. The keys manager does not detect a
  `TranslocoService` got from an `Injector` either: mark its keys the same
  way.
- Mark an `ngModel` that only drives a control of the component itself with
  `[ngModelOptions]="{ standalone: true }"`: Angular 22 warns when an
  `ngModel` sits in a parent form it cannot register with.

## Inputs and outputs

- Use the `input()`, `output()` and `model()` APIs, not the `@Input()` and
  `@Output()` decorators.

## State management

1. Local component state → Angular Signals
2. Application state → NgRx Signal Store

Use `@ngrx/signals`: `signalStore`, `withState`, `withMethods`,
`withComputed`, `signalStoreFeature`, `patchState`.

Do not introduce NgRx Store reducers/effects, BehaviorSubject stores or
custom RxJS state services.

## Code quality

- Avoid the use of `any`.
- Prefer explicit types.
- Keep functions small and testable.
- All code comments must be written in English.

## Zoneless mode

- Do not rely on zone-based change detection.
- Prefer Angular Signals to trigger updates.
- Avoid patterns requiring `NgZone`.
- Do not introduce `zone.js` dependencies.
