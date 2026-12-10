# Changelog

## [22.0.0](https://github.com/rero/sonar-ui/compare/v21.1.1...v22.0.0) (2026-12-10)

### ⚠ BREAKING CHANGES

* **angular:** update to angular 22.3

### Build System

* **angular:** update to angular 22.3 ([880acce](https://github.com/rero/sonar-ui/commit/880accebc352fc84454fc7a16c6ae0cd96f446b5))

## [21.1.1](https://github.com/rero/sonar-ui/compare/v21.1.0...v21.1.1) (2026-10-26)

### Bug Fixes

* **editor:** offer new value unless exact match ([06971af](https://github.com/rero/sonar-ui/commit/06971af5e8468ff41542c7c10d5ff1fa7d8e5dda))

## [21.1.0](https://github.com/rero/sonar-ui/compare/v21.0.0...v21.1.0) (2026-08-26)

### Features

* **documents:** add citation component ([37cadfc](https://github.com/rero/sonar-ui/commit/37cadfc4577626b12f961aa38dc83a97804f696c))
* **documents:** add export formats ([e5378d4](https://github.com/rero/sonar-ui/commit/e5378d481c3bada5fcf6fc108374215a4df43d2c))
* **icons:** migrate to Font Awesome v7 ([395976e](https://github.com/rero/sonar-ui/commit/395976e647c60aa5cb7fd75acf6e682754f97c09))
* **ssl:** serve the dev server over https with a dev certificate ([03b54d9](https://github.com/rero/sonar-ui/commit/03b54d97c9d8334f486a951add4aee6f14bb9575))
* **swisscovery:** add error toast on search failure ([35e9786](https://github.com/rero/sonar-ui/commit/35e9786cd595fef4e817610976935fa0062285e9))
* **translate:** allow language config override ([021cec7](https://github.com/rero/sonar-ui/commit/021cec772fd062ea9c766f9e16e423551cc676fe))

### Bug Fixes

* **deposit:** fix the Continue button after a breadcrumb navigation ([5f0e7fd](https://github.com/rero/sonar-ui/commit/5f0e7fdbc05a8bcab0efd701584ae078dd0f3d76))
* display the custom fields with their configured label ([567cbb9](https://github.com/rero/sonar-ui/commit/567cbb9682a5379c86d2efe821d175aa5be75d2d))
* **documents:** show the full-text toggle even without a query ([f5ea15f](https://github.com/rero/sonar-ui/commit/f5ea15f77ab118cfbfd51359dbd8aa8823e24073)), closes [rero/sonar#671](https://github.com/rero/sonar/issues/671)
* **projects:** replace incorrect css colour class ([d0b8b71](https://github.com/rero/sonar-ui/commit/d0b8b710292111e9cb0638b32158ee091bfaacff))
* **routing:** fix contributor link on the shared detail page ([40c93c1](https://github.com/rero/sonar-ui/commit/40c93c159b736ed4d546a4dfb9271a9a0e0a5af0))
* **routing:** fix public view detailUrl resolution ([c6a526a](https://github.com/rero/sonar-ui/commit/c6a526a59ccf67959247699db7945762ca097321))
* **search:** translate the selected filter buttons ([9b14144](https://github.com/rero/sonar-ui/commit/9b14144cd4a8f0cec10cc11e7b44a911c347ba21))
* submit record for validation not working ([5254aed](https://github.com/rero/sonar-ui/commit/5254aedb2f5e98320386a95db049f4cbd9138082))
* **users:** add missing route to create a new user ([bb6ea25](https://github.com/rero/sonar-ui/commit/bb6ea254ca567ac485c148576b501eacae300653))

## [v21.0.0](https://github.com/rero/sonar-ui/tree/v21.0.0) (2026-06-11)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v19.0.3...v21.0.0)

**Breaking change:**

- chore: migrate to Angular 21 with NgRx Signal Store and zoneless change detection [#470](https://github.com/rero/sonar-ui/pull/470) (by @Garfield-fr & @jma)

**Other changes:**

- ci: fix build by dropping Node.js version matrix [#450](https://github.com/rero/sonar-ui/pull/450) (by @PascalRepond)
- build: add workflow to publish releases to npm [#449](https://github.com/rero/sonar-ui/pull/449) (by @PascalRepond)

## [v19.0.3](https://github.com/rero/sonar-ui/tree/v19.0.3) (2026-02-10)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v19.0.2...v19.0.3)

**Fixes:**

- fix(validation): restore ValidationComponent accidentally deleted [#444](https://github.com/rero/sonar-ui/pull/444) (by @PascalRepond)
- fix: incorrect label for HEPVs project detail view [#437](https://github.com/rero/sonar-ui/pull/437) (by @PascalRepond)

## [v19.0.2](https://github.com/rero/sonar-ui/tree/v19.0.2) (2025-11-19)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v19.0.1...v19.0.2)

**Fixes:**

- fix: the autocomplete does not work on editor [#427](https://github.com/rero/sonar-ui/pull/427) (by @jma)

**Other changes:**

- chore: update dependencies [#421](https://github.com/rero/sonar-ui/pull/421) (by @PascalRepond)

## [v19.0.1](https://github.com/rero/sonar-ui/tree/v19.0.1) (2025-10-16)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v19.0.0...v19.0.1)

**Fixes:**

- fix: hide "edit files" tabs if the user does not have the right permissions [#424](https://github.com/rero/sonar-ui/pull/424) (by @jma, @Garfield-fr, @PascalRepond)

**Other:**

- chore(actions): auto-assign PR author [#422](https://github.com/rero/sonar-ui/pull/422) (by @PascalRepond)

## [v19.0.0](https://github.com/rero/sonar-ui/tree/v19.0.0) (2025-10-08)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v14.0.1...v19.0.0)

**New features:**

- chore: upgrade to Angular 19 [#370](https://github.com/rero/sonar-ui/pull/370) (by @jma)
- feat(document): add latex transformation [#406](https://github.com/rero/sonar-ui/pull/406) (by @Garfield-fr)
- feat(deposit): add validate and see other deposits button [#398](https://github.com/rero/sonar-ui/pull/398) (by @Garfield-fr)
- feat: add page title [#396](https://github.com/rero/sonar-ui/pull/396) (by @Garfield-fr)
- feat(document): add license logo and link [#397](https://github.com/rero/sonar-ui/pull/397) (by @Garfield-fr)

**Enhancements:**

- fix(document): file label on stats [#416](https://github.com/rero/sonar-ui/pull/416) (by @Garfield-fr)
- feat: display file label on the file download statistics [#412](https://github.com/rero/sonar-ui/pull/412) (by @jma)
- feat(filters): translate button name [#405](https://github.com/rero/sonar-ui/pull/405) (by @Garfield-fr)
- style(document): enhanced brief and detail view [#399](https://github.com/rero/sonar-ui/pull/399) (by @Garfield-fr)
- style(deposit): enhance deposit detailed view [#391](https://github.com/rero/sonar-ui/pull/391) (by @jma)
- style: enhance theming [#382](https://github.com/rero/sonar-ui/pull/382) (by @PascalRepond)
- style: add custom prime config [#380](https://github.com/rero/sonar-ui/pull/380) (by @PascalRepond)

**Fixes:**

- fix: add missing translation for files deposit step [#420](https://github.com/rero/sonar-ui/pull/420) (by @PascalRepond)
- fix(deposit): unable to remove embargo on files [#419](https://github.com/rero/sonar-ui/pull/419) (by @jma)
- fix: remove ark identifier from the document editor [#413](https://github.com/rero/sonar-ui/pull/413) (by @jma)
- fix(document): update metadata on edit file [#418](https://github.com/rero/sonar-ui/pull/418) (by @Garfield-fr)
- fix(document): update the list of files [#417](https://github.com/rero/sonar-ui/pull/417) (by @Garfield-fr)
- fix(files): number of files in filter label [#414](https://github.com/rero/sonar-ui/pull/414) (by @PascalRepond)
- fix: set default value on the select of the swisscovery import [#410](https://github.com/rero/sonar-ui/pull/410) (by @jma)
- fix: open logout in the same tab [#408](https://github.com/rero/sonar-ui/pull/408) (by @jma)
- fix: remove 'Admin' entry from the admin menu [#402](https://github.com/rero/sonar-ui/pull/402) (by @PascalRepond)
- fix(deposit): fix redirection for deposit another publication. [#401](https://github.com/rero/sonar-ui/pull/401) (by @PascalRepond)
- fix(document): fix classification and subject links [#400](https://github.com/rero/sonar-ui/pull/400) (by @PascalRepond)
- fix(document): change the order of files tabs [#392](https://github.com/rero/sonar-ui/pull/392) (by @Garfield-fr)
- style: restore OA-orange as secondary colour [#394](https://github.com/rero/sonar-ui/pull/394) (by @PascalRepond)
- fix(document): fix wrap subject tag [#389](https://github.com/rero/sonar-ui/pull/389) (by @Garfield-fr)
- fix(files): fix preview link on the other files list [#388](https://github.com/rero/sonar-ui/pull/388) (by @jma)
- style(editor): enhance the autocomplete html value [#384](https://github.com/rero/sonar-ui/pull/384) (by @jma)
- fix(documents): fix preview button [#383](https://github.com/rero/sonar-ui/pull/383) (by @jma)
- fix(deposit): fix unable to validate a deposit [#381](https://github.com/rero/sonar-ui/pull/381) (by @jma)
- fix(deposit): fix import all fields from pdf [#378](https://github.com/rero/sonar-ui/pull/378) (by @jma)
- fix(document): file preview [#376](https://github.com/rero/sonar-ui/pull/376) (by @Garfield-fr)
- fix(deposit): swisscovery import [#375](https://github.com/rero/sonar-ui/pull/375) (by @Garfield-fr)
- fix(deposit): Change the header title on history panel [#374](https://github.com/rero/sonar-ui/pull/374) (by @Garfield-fr)
- fix: deposit form [#372](https://github.com/rero/sonar-ui/pull/372) (by @Garfield-fr)
- chore: remove margin on body [#371](https://github.com/rero/sonar-ui/pull/371) (by @Garfield-fr)

**Other changes:**

- chore(dev): update eslint settings [#407](https://github.com/rero/sonar-ui/pull/407) (by @PascalRepond)
- refactor: transform to signal [#403](https://github.com/rero/sonar-ui/pull/403) (by @Garfield-fr)
- chore: update dependencies [#393](https://github.com/rero/sonar-ui/pull/393) (by @PascalRepond)
- chore: remove filesize pipe [#387](https://github.com/rero/sonar-ui/pull/387) (by @Garfield-fr)
- chore(deposit): display the history in a modal dialog [#385](https://github.com/rero/sonar-ui/pull/385) (by @jma)
- chore: update dependencies [#379](https://github.com/rero/sonar-ui/pull/379) (by @jma)
- chore(document): change label on search fields [#377](https://github.com/rero/sonar-ui/pull/377) (by @Garfield-fr)
- chore: standardize confirmation messages [#373](https://github.com/rero/sonar-ui/pull/373) (by @Garfield-fr)

## [v14.0.1](https://github.com/rero/sonar-ui/tree/v14.0.1) (2023-12-20)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v14.0.0...v14.0.1)

**Enhancements:**

- files: add files permissions to organisations and collections [\#357](https://github.com/rero/sonar-ui/pull/357) (by @jma)

**Fixes:**

- fix: search components translations [\#355](https://github.com/rero/sonar-ui/pull/355) (by @PascalRepond)
- chore: update github templates [\#350](https://github.com/rero/sonar-ui/pull/350) (by @PascalRepond)

## [v14.0.0](https://github.com/rero/sonar-ui/tree/v14.0.0) (2023-08-22)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v1.6.0...v14.0.0)

**Enhancements:**

- documents: add files permissions [\#340](https://github.com/rero/sonar-ui/pull/340) (by @jma)

**Fixes:**

- translations: add missing manual translation [\#343](https://github.com/rero/sonar-ui/pull/343) (by @PascalRepond)
- organisation: add missing fields to the detailed view [\#338](https://github.com/rero/sonar-ui/pull/338) (by @jma)

**Other changes:**

- dependencies: move to angular 14 [\#339](https://github.com/rero/sonar-ui/pull/339) (by @jma)

## [v1.6.0](https://github.com/rero/sonar-ui/tree/v1.6.0) (2022-08-25)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v1.5.0...v1.6.0)

**Implemented enhancements:**

- documents: add search link on the author's name [\#318](https://github.com/rero/sonar-ui/pull/318) (by @Garfield-fr)
- record: add record statistics section in admin view [\#316](https://github.com/rero/sonar-ui/pull/316) (by @vgranata)
- document: add related to field on the detailed view [\#307](https://github.com/rero/sonar-ui/pull/307) (by @Garfield-fr)

**Fixed bugs:**

- editors: fix ng-core compatibility [\#320](https://github.com/rero/sonar-ui/pull/320) (by @PascalRepond)
- deposit editor: remove preview display [\#319](https://github.com/rero/sonar-ui/pull/319) (by @PascalRepond)

## [v1.5.0](https://github.com/rero/sonar-ui/tree/v1.5.0) (2022-05-05)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v1.4.3...v1.5.0)

**Implemented enhancements:**

- documents: add and improve fields on detailed view [\#303](https://github.com/rero/sonar-ui/pull/303) ([Garfield-fr](https://github.com/Garfield-fr))

**Fixed bugs:**

- documents: fix tooltip on contributions [\#311](https://github.com/rero/sonar-ui/pull/311) ([Garfield-fr](https://github.com/Garfield-fr))
- documents: fix abstracts sort [\#304](https://github.com/rero/sonar-ui/pull/304) ([Garfield-fr](https://github.com/Garfield-fr))

## [v1.4.3](https://github.com/rero/sonar-ui/tree/v1.4.3) (2022-03-10)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v1.4.2...v1.4.3)

**Merged pull requests:**

- documentation: improve changelog generation [\#299](https://github.com/rero/sonar-ui/pull/299) ([PascalRepond](https://github.com/PascalRepond))
- document and preprint: label change for preprint [\#296](https://github.com/rero/sonar-ui/pull/296) ([Garfield-fr](https://github.com/Garfield-fr))
- documents: add a configuration for links on identifiers [\#294](https://github.com/rero/sonar-ui/pull/294) ([Garfield-fr](https://github.com/Garfield-fr))
- documents: hide label file in the detailed view [\#293](https://github.com/rero/sonar-ui/pull/293) ([Garfield-fr](https://github.com/Garfield-fr))
- documents: remove organisation tag [\#292](https://github.com/rero/sonar-ui/pull/292) ([Garfield-fr](https://github.com/Garfield-fr))
- menu: remove entries on administration menu [\#286](https://github.com/rero/sonar-ui/pull/286) ([Garfield-fr](https://github.com/Garfield-fr))

## [v1.4.2](https://github.com/rero/sonar-ui/tree/v1.4.2) (2022-02-03)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v1.4.1...v1.4.2)

**Merged pull requests:**

- organisation: show personalized facets on detail view [\#281](https://github.com/rero/sonar-ui/pull/281) ([Garfield-fr](https://github.com/Garfield-fr))
- interface: instability of the interface language [\#280](https://github.com/rero/sonar-ui/pull/280) ([Garfield-fr](https://github.com/Garfield-fr))
- deposit: allow custom fields to be entered on submission [\#276](https://github.com/rero/sonar-ui/pull/276) ([Garfield-fr](https://github.com/Garfield-fr))

## [v1.4.1](https://github.com/rero/sonar-ui/tree/v1.4.1) (2021-12-02)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v1.4.0...v1.4.1)

**Merged pull requests:**

- deposit: fix the contributors form [\#275](https://github.com/rero/sonar-ui/pull/275) ([Garfield-fr](https://github.com/Garfield-fr))

## [v1.4.0](https://github.com/rero/sonar-ui/tree/v1.4.0) (2021-11-10)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v1.3.0...v1.4.0)

**Merged pull requests:**

- release: version 1.4.0 [\#272](https://github.com/rero/sonar-ui/pull/272) ([jma](https://github.com/jma))
- deposit: fix allow submit and validation with save [\#271](https://github.com/rero/sonar-ui/pull/271) ([jma](https://github.com/jma))
- organisations: multilingual footer field [\#270](https://github.com/rero/sonar-ui/pull/270) ([Garfield-fr](https://github.com/Garfield-fr))
- documents: aggregations order from backend [\#266](https://github.com/rero/sonar-ui/pull/266) ([jma](https://github.com/jma))
- translations: update catalog [\#262](https://github.com/rero/sonar-ui/pull/262) ([sebdeleze](https://github.com/sebdeleze))
- documents: display more info for masked property [\#261](https://github.com/rero/sonar-ui/pull/261) ([sebdeleze](https://github.com/sebdeleze))
- records: add configuration for sorting records [\#260](https://github.com/rero/sonar-ui/pull/260) ([sebdeleze](https://github.com/sebdeleze))
- deposits: add links in confirmation page [\#259](https://github.com/rero/sonar-ui/pull/259) ([sebdeleze](https://github.com/sebdeleze))
- deposits: import record from swisscovery [\#258](https://github.com/rero/sonar-ui/pull/258) ([sebdeleze](https://github.com/sebdeleze))
- dependencies: fix security issues [\#257](https://github.com/rero/sonar-ui/pull/257) ([sebdeleze](https://github.com/sebdeleze))
- project: add resource for subdivisions [\#248](https://github.com/rero/sonar-ui/pull/248) ([sebdeleze](https://github.com/sebdeleze))

## [v1.3.0](https://github.com/rero/sonar-ui/tree/v1.3.0) (2021-08-03)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v1.2.0...v1.3.0)

**Merged pull requests:**

- users: remove `missing_organisations` aggregation [\#251](https://github.com/rero/sonar-ui/pull/251) ([sebdeleze](https://github.com/sebdeleze))
- translations: update catalog [\#250](https://github.com/rero/sonar-ui/pull/250) ([sebdeleze](https://github.com/sebdeleze))
- deposits: store document date extracted from PDF [\#247](https://github.com/rero/sonar-ui/pull/247) ([sebdeleze](https://github.com/sebdeleze))
- documents: display `masked` property info [\#245](https://github.com/rero/sonar-ui/pull/245) ([sebdeleze](https://github.com/sebdeleze))

## [v1.2.0](https://github.com/rero/sonar-ui/tree/v1.2.0) (2021-07-14)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v1.1.0...v1.2.0)

**Merged pull requests:**

- translations: update catalog [\#246](https://github.com/rero/sonar-ui/pull/246) ([sebdeleze](https://github.com/sebdeleze))
- documents: classification and subjects clickable [\#243](https://github.com/rero/sonar-ui/pull/243) ([sebdeleze](https://github.com/sebdeleze))
- lang: fix language setting [\#242](https://github.com/rero/sonar-ui/pull/242) ([sebdeleze](https://github.com/sebdeleze))
- documents: hide Dewey classification [\#241](https://github.com/rero/sonar-ui/pull/241) ([sebdeleze](https://github.com/sebdeleze))

## [v1.1.0](https://github.com/rero/sonar-ui/tree/v1.1.0) (2021-06-16)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v1.0.1...v1.1.0)

**Closed issues:**

- Error when searching on a TypeAhead field [\#200](https://github.com/rero/sonar-ui/issues/200)

**Merged pull requests:**

- translations: update catalog [\#237](https://github.com/rero/sonar-ui/pull/237) ([sebdeleze](https://github.com/sebdeleze))
- projects: add resource for collections [\#235](https://github.com/rero/sonar-ui/pull/235) ([sebdeleze](https://github.com/sebdeleze))
- deposits: improve process [\#233](https://github.com/rero/sonar-ui/pull/233) ([sebdeleze](https://github.com/sebdeleze))
- records: enable markdown [\#232](https://github.com/rero/sonar-ui/pull/232) ([sebdeleze](https://github.com/sebdeleze))
- translations: update catalog [\#231](https://github.com/rero/sonar-ui/pull/231) ([sebdeleze](https://github.com/sebdeleze))
- dependencies: fix security issues [\#230](https://github.com/rero/sonar-ui/pull/230) ([sebdeleze](https://github.com/sebdeleze))
- dependencies: fix security issues [\#224](https://github.com/rero/sonar-ui/pull/224) ([sebdeleze](https://github.com/sebdeleze))
- translations: update catalog [\#223](https://github.com/rero/sonar-ui/pull/223) ([sebdeleze](https://github.com/sebdeleze))
- projects: enable CSV export [\#221](https://github.com/rero/sonar-ui/pull/221) ([sebdeleze](https://github.com/sebdeleze))
- documents: change `open_access` filter value [\#220](https://github.com/rero/sonar-ui/pull/220) ([sebdeleze](https://github.com/sebdeleze))
- projects: validation workflow [\#219](https://github.com/rero/sonar-ui/pull/219) ([sebdeleze](https://github.com/sebdeleze))
- documents: display facet for `sections` field [\#217](https://github.com/rero/sonar-ui/pull/217) ([sebdeleze](https://github.com/sebdeleze))
- editor: handle custom form type [\#215](https://github.com/rero/sonar-ui/pull/215) ([sebdeleze](https://github.com/sebdeleze))
- documents: handle custom fields for organisations [\#214](https://github.com/rero/sonar-ui/pull/214) ([sebdeleze](https://github.com/sebdeleze))
- documents: configure open access filter [\#211](https://github.com/rero/sonar-ui/pull/211) ([sebdeleze](https://github.com/sebdeleze))
- translations: update catalog [\#210](https://github.com/rero/sonar-ui/pull/210) ([sebdeleze](https://github.com/sebdeleze))
- projects: detail view for HEP Valais [\#209](https://github.com/rero/sonar-ui/pull/209) ([sebdeleze](https://github.com/sebdeleze))
- project: update dependencies [\#206](https://github.com/rero/sonar-ui/pull/206) ([sebdeleze](https://github.com/sebdeleze))
- security: update dependencies [\#205](https://github.com/rero/sonar-ui/pull/205) ([sebdeleze](https://github.com/sebdeleze))
- styles: add styles for datepicker [\#203](https://github.com/rero/sonar-ui/pull/203) ([sebdeleze](https://github.com/sebdeleze))
- translations: update catalog [\#202](https://github.com/rero/sonar-ui/pull/202) ([sebdeleze](https://github.com/sebdeleze))
- editor: fix remote typeahead [\#201](https://github.com/rero/sonar-ui/pull/201) ([sebdeleze](https://github.com/sebdeleze))
- resources: use `id` property for records [\#199](https://github.com/rero/sonar-ui/pull/199) ([sebdeleze](https://github.com/sebdeleze))
- translations: update catalog [\#197](https://github.com/rero/sonar-ui/pull/197) ([sebdeleze](https://github.com/sebdeleze))
- project: update link to public interface [\#195](https://github.com/rero/sonar-ui/pull/195) ([sebdeleze](https://github.com/sebdeleze))
- translations: load backend translations [\#194](https://github.com/rero/sonar-ui/pull/194) ([sebdeleze](https://github.com/sebdeleze))

## [v1.0.1](https://github.com/rero/sonar-ui/tree/v1.0.1) (2021-02-12)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v1.0.0...v1.0.1)

**Merged pull requests:**

- translations: update catalog [\#193](https://github.com/rero/sonar-ui/pull/193) ([sebdeleze](https://github.com/sebdeleze))

## [v1.0.0](https://github.com/rero/sonar-ui/tree/v1.0.0) (2021-02-12)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.5.0...v1.0.0)

**Implemented enhancements:**

- users: separate first name and last name. [\#186](https://github.com/rero/sonar-ui/pull/186) ([sebdeleze](https://github.com/sebdeleze))
- deposits: limit uploads to 500Mb [\#183](https://github.com/rero/sonar-ui/pull/183) ([sebdeleze](https://github.com/sebdeleze))
- documents: set DOI clickable [\#182](https://github.com/rero/sonar-ui/pull/182) ([sebdeleze](https://github.com/sebdeleze))

**Closed issues:**

- Update UI to angular 11 [\#170](https://github.com/rero/sonar-ui/issues/170)
- Show pages by institutions with description [\#28](https://github.com/rero/sonar-ui/issues/28)
- Show hierarchical facets in public search [\#20](https://github.com/rero/sonar-ui/issues/20)

**Merged pull requests:**

- project: update copyright year [\#192](https://github.com/rero/sonar-ui/pull/192) ([sebdeleze](https://github.com/sebdeleze))
- editor: improve display [\#191](https://github.com/rero/sonar-ui/pull/191) ([sebdeleze](https://github.com/sebdeleze))
- translations: update catalog [\#189](https://github.com/rero/sonar-ui/pull/189) ([sebdeleze](https://github.com/sebdeleze))
- gh actions: set the stale workflow [\#187](https://github.com/rero/sonar-ui/pull/187) ([sebdeleze](https://github.com/sebdeleze))
- security: update dependencies [\#185](https://github.com/rero/sonar-ui/pull/185) ([sebdeleze](https://github.com/sebdeleze))
- dependencies: upgrade ng-core [\#180](https://github.com/rero/sonar-ui/pull/180) ([sebdeleze](https://github.com/sebdeleze))
- compiler: remove ngcc in post install [\#178](https://github.com/rero/sonar-ui/pull/178) ([sebdeleze](https://github.com/sebdeleze))
- deposit: improve editor [\#176](https://github.com/rero/sonar-ui/pull/176) ([sebdeleze](https://github.com/sebdeleze))
- dependencies: update to angular 11 [\#171](https://github.com/rero/sonar-ui/pull/171) ([sebdeleze](https://github.com/sebdeleze))
- translations: update catalogs [\#167](https://github.com/rero/sonar-ui/pull/167) ([sebdeleze](https://github.com/sebdeleze))
- projects: activate resource [\#162](https://github.com/rero/sonar-ui/pull/162) ([sebdeleze](https://github.com/sebdeleze))

## [v0.5.0](https://github.com/rero/sonar-ui/tree/v0.5.0) (2020-11-13)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.4.0...v0.5.0)

**Merged pull requests:**

- release: version 0.5.0 [\#160](https://github.com/rero/sonar-ui/pull/160) ([sebdeleze](https://github.com/sebdeleze))
- documents: enable editor long mode [\#159](https://github.com/rero/sonar-ui/pull/159) ([sebdeleze](https://github.com/sebdeleze))
- translations: update catalogs [\#158](https://github.com/rero/sonar-ui/pull/158) ([sebdeleze](https://github.com/sebdeleze))
- translations: update catalogs [\#156](https://github.com/rero/sonar-ui/pull/156) ([sebdeleze](https://github.com/sebdeleze))
- documents: display meeting text [\#155](https://github.com/rero/sonar-ui/pull/155) ([sebdeleze](https://github.com/sebdeleze))
- documents: display embargo date [\#153](https://github.com/rero/sonar-ui/pull/153) ([sebdeleze](https://github.com/sebdeleze))
- deposit: add license [\#151](https://github.com/rero/sonar-ui/pull/151) ([sebdeleze](https://github.com/sebdeleze))
- documents: display files [\#150](https://github.com/rero/sonar-ui/pull/150) ([sebdeleze](https://github.com/sebdeleze))
- organisations: remove manual translations [\#149](https://github.com/rero/sonar-ui/pull/149) ([sebdeleze](https://github.com/sebdeleze))
- dependencies: upgrade ng-core library [\#147](https://github.com/rero/sonar-ui/pull/147) ([sebdeleze](https://github.com/sebdeleze))
- translations: update `unisi` key [\#144](https://github.com/rero/sonar-ui/pull/144) ([sebdeleze](https://github.com/sebdeleze))
- Translations update from Weblate [\#143](https://github.com/rero/sonar-ui/pull/143) ([weblate](https://github.com/weblate))
- users: facet for users without organisation [\#142](https://github.com/rero/sonar-ui/pull/142) ([sebdeleze](https://github.com/sebdeleze))
- security: update dependencies [\#141](https://github.com/rero/sonar-ui/pull/141) ([sebdeleze](https://github.com/sebdeleze))
- documents: display thumbnails in brief views. [\#140](https://github.com/rero/sonar-ui/pull/140) ([sebdeleze](https://github.com/sebdeleze))
- documents: add configurations for handling files [\#139](https://github.com/rero/sonar-ui/pull/139) ([sebdeleze](https://github.com/sebdeleze))
- Translations update from Weblate [\#137](https://github.com/rero/sonar-ui/pull/137) ([weblate](https://github.com/weblate))

## [v0.4.0](https://github.com/rero/sonar-ui/tree/v0.4.0) (2020-09-08)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.3.0...v0.4.0)

**Closed issues:**

- Show more values in facets [\#131](https://github.com/rero/sonar-ui/issues/131)
- Add choices for local identifiers in deposits [\#124](https://github.com/rero/sonar-ui/issues/124)
- Deposit process review [\#123](https://github.com/rero/sonar-ui/issues/123)
- Checkbox for full text search \(by default disabled\) [\#126](https://github.com/rero/sonar-ui/issues/126)
- Add degree field in deposit form [\#122](https://github.com/rero/sonar-ui/issues/122)
- Improve permissions to access resources [\#114](https://github.com/rero/sonar-ui/issues/114)
- Update admin interface [\#113](https://github.com/rero/sonar-ui/issues/113)

**Merged pull requests:**

- translations: update catalogs [\#136](https://github.com/rero/sonar-ui/pull/136) ([sebdeleze](https://github.com/sebdeleze))
- translations: update catalogs [\#135](https://github.com/rero/sonar-ui/pull/135) ([sebdeleze](https://github.com/sebdeleze))
- security: update dependencies [\#134](https://github.com/rero/sonar-ui/pull/134) ([sebdeleze](https://github.com/sebdeleze))
- records: set maximum size for aggregations [\#132](https://github.com/rero/sonar-ui/pull/132) ([sebdeleze](https://github.com/sebdeleze))
- users: display organisation information [\#130](https://github.com/rero/sonar-ui/pull/130) ([sebdeleze](https://github.com/sebdeleze))
- deposit: improve review [\#129](https://github.com/rero/sonar-ui/pull/129) ([sebdeleze](https://github.com/sebdeleze))
- deposits: add identifiers [\#128](https://github.com/rero/sonar-ui/pull/128) ([sebdeleze](https://github.com/sebdeleze))
- documents: enable search in full-text [\#127](https://github.com/rero/sonar-ui/pull/127) ([sebdeleze](https://github.com/sebdeleze))
- organisations: enable files management [\#125](https://github.com/rero/sonar-ui/pull/125) ([sebdeleze](https://github.com/sebdeleze))
- styles: add fonts to global CSS file. [\#121](https://github.com/rero/sonar-ui/pull/121) ([sebdeleze](https://github.com/sebdeleze))
- security: update dependencies [\#120](https://github.com/rero/sonar-ui/pull/120) ([sebdeleze](https://github.com/sebdeleze))
- Translations update from Weblate [\#118](https://github.com/rero/sonar-ui/pull/118) ([weblate](https://github.com/weblate))
- translations: update catalogs [\#117](https://github.com/rero/sonar-ui/pull/117) ([sebdeleze](https://github.com/sebdeleze))
- records: enable files management for documents [\#116](https://github.com/rero/sonar-ui/pull/116) ([sebdeleze](https://github.com/sebdeleze))
- interface: add language switcher and footer [\#115](https://github.com/rero/sonar-ui/pull/115) ([sebdeleze](https://github.com/sebdeleze))
- documents: add dissertation property [\#112](https://github.com/rero/sonar-ui/pull/112) ([sebdeleze](https://github.com/sebdeleze))
- document: update README file [\#110](https://github.com/rero/sonar-ui/pull/110) ([sebdeleze](https://github.com/sebdeleze))
- document: display date for provision activities [\#109](https://github.com/rero/sonar-ui/pull/109) ([sebdeleze](https://github.com/sebdeleze))
- project: compilation error [\#108](https://github.com/rero/sonar-ui/pull/108) ([sebdeleze](https://github.com/sebdeleze))
- dependencies: upgrade ng-core library [\#107](https://github.com/rero/sonar-ui/pull/107) ([sebdeleze](https://github.com/sebdeleze))
- security: update dependencies [\#105](https://github.com/rero/sonar-ui/pull/105) ([sebdeleze](https://github.com/sebdeleze))
- project: use ngx-spinner from ng-core. [\#104](https://github.com/rero/sonar-ui/pull/104) ([sebdeleze](https://github.com/sebdeleze))
- organisation: improve specific URL [\#103](https://github.com/rero/sonar-ui/pull/103) ([sebdeleze](https://github.com/sebdeleze))
- documents: improve detail views [\#102](https://github.com/rero/sonar-ui/pull/102) ([sebdeleze](https://github.com/sebdeleze))
- documents: improve brief views [\#100](https://github.com/rero/sonar-ui/pull/100) ([sebdeleze](https://github.com/sebdeleze))
- users: limit user to one role [\#99](https://github.com/rero/sonar-ui/pull/99) ([sebdeleze](https://github.com/sebdeleze))

## [v0.3.0](https://github.com/rero/sonar-ui/tree/v0.3.0) (2020-06-26)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.2.0...v0.3.0)

**Closed issues:**

- Deposit without files is not possible [\#90](https://github.com/rero/sonar-ui/issues/90)
- Avoid cache on HTTP API calls [\#89](https://github.com/rero/sonar-ui/issues/89)
- Translations are not loaded in some browsers. [\#88](https://github.com/rero/sonar-ui/issues/88)
- Fix translations extractions [\#69](https://github.com/rero/sonar-ui/issues/69)
- Change behavior of submission form, when document type is changed. [\#68](https://github.com/rero/sonar-ui/issues/68)
- Translate document types values in aggregation [\#67](https://github.com/rero/sonar-ui/issues/67)
- Filter records by user's organisation in admin views. [\#66](https://github.com/rero/sonar-ui/issues/66)
- Improves user editor: [\#65](https://github.com/rero/sonar-ui/issues/65)
- Improves organisation editor, as an organization cannot be added. [\#64](https://github.com/rero/sonar-ui/issues/64)
- Improves document editor, as it displays all the field now and it cannot be saved. [\#63](https://github.com/rero/sonar-ui/issues/63)
- Submission process changes [\#62](https://github.com/rero/sonar-ui/issues/62)
- Provide a link to go back to frontend, in administration. [\#61](https://github.com/rero/sonar-ui/issues/61)
- Typehead field for search on every pages [\#29](https://github.com/rero/sonar-ui/issues/29)
- Online help page [\#21](https://github.com/rero/sonar-ui/issues/21)
- Generate file preview [\#13](https://github.com/rero/sonar-ui/issues/13)

**Merged pull requests:**

- users: rename role publisher [\#98](https://github.com/rero/sonar-ui/pull/98) ([sebdeleze](https://github.com/sebdeleze))
- deposits: improve preview display [\#97](https://github.com/rero/sonar-ui/pull/97) ([sebdeleze](https://github.com/sebdeleze))
- search: aggregations update [\#96](https://github.com/rero/sonar-ui/pull/96) ([sebdeleze](https://github.com/sebdeleze))
- design: change font family. [\#94](https://github.com/rero/sonar-ui/pull/94) ([sebdeleze](https://github.com/sebdeleze))
- translations: Transifex integration [\#93](https://github.com/rero/sonar-ui/pull/93) ([sebdeleze](https://github.com/sebdeleze))
- api: HTTP interceptor [\#92](https://github.com/rero/sonar-ui/pull/92) ([sebdeleze](https://github.com/sebdeleze))
- deposit: error in deposit without file [\#91](https://github.com/rero/sonar-ui/pull/91) ([sebdeleze](https://github.com/sebdeleze))
- account: profile edition [\#87](https://github.com/rero/sonar-ui/pull/87) ([sebdeleze](https://github.com/sebdeleze))
- organisations: search route [\#86](https://github.com/rero/sonar-ui/pull/86) ([sebdeleze](https://github.com/sebdeleze))
- translations: HTTP loader [\#85](https://github.com/rero/sonar-ui/pull/85) ([sebdeleze](https://github.com/sebdeleze))
- user: add role publisher [\#84](https://github.com/rero/sonar-ui/pull/84) ([sebdeleze](https://github.com/sebdeleze))
- deposits: show deposits for publishers [\#83](https://github.com/rero/sonar-ui/pull/83) ([sebdeleze](https://github.com/sebdeleze))
- security: check permissions for logged user [\#81](https://github.com/rero/sonar-ui/pull/81) ([sebdeleze](https://github.com/sebdeleze))
- deposit: editor form options [\#80](https://github.com/rero/sonar-ui/pull/80) ([sebdeleze](https://github.com/sebdeleze))
- search: translate document types [\#79](https://github.com/rero/sonar-ui/pull/79) ([sebdeleze](https://github.com/sebdeleze))
- documents: improve editor [\#78](https://github.com/rero/sonar-ui/pull/78) ([sebdeleze](https://github.com/sebdeleze))
- translations: translate form options [\#77](https://github.com/rero/sonar-ui/pull/77) ([sebdeleze](https://github.com/sebdeleze))
- organisations: improve the display of organisations. [\#76](https://github.com/rero/sonar-ui/pull/76) ([sebdeleze](https://github.com/sebdeleze))
- users: improve the display of users. [\#75](https://github.com/rero/sonar-ui/pull/75) ([sebdeleze](https://github.com/sebdeleze))
- dependency: upgrade ng-core [\#74](https://github.com/rero/sonar-ui/pull/74) ([sebdeleze](https://github.com/sebdeleze))
- organisation: update code property [\#73](https://github.com/rero/sonar-ui/pull/73) ([sebdeleze](https://github.com/sebdeleze))
- organisation: standardize name [\#72](https://github.com/rero/sonar-ui/pull/72) ([sebdeleze](https://github.com/sebdeleze))
- navigation: add link to public interface [\#71](https://github.com/rero/sonar-ui/pull/71) ([sebdeleze](https://github.com/sebdeleze))
- translations: fix messages extraction [\#70](https://github.com/rero/sonar-ui/pull/70) ([sebdeleze](https://github.com/sebdeleze))

## [v0.2.0](https://github.com/rero/sonar-ui/tree/v0.2.0) (2020-04-17)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.1.11...v0.2.0)

**Closed issues:**

- Adapt deposit process with final deposit data model [\#47](https://github.com/rero/sonar-ui/issues/47)
- Extract PDF metadata only if required [\#39](https://github.com/rero/sonar-ui/issues/39)

**Merged pull requests:**

- security: update dependencies [\#60](https://github.com/rero/sonar-ui/pull/60) ([sebdeleze](https://github.com/sebdeleze))
- project: standardize code [\#58](https://github.com/rero/sonar-ui/pull/58) ([sebdeleze](https://github.com/sebdeleze))
- deposit: finalize process [\#57](https://github.com/rero/sonar-ui/pull/57) ([sebdeleze](https://github.com/sebdeleze))
- security: update dependencies [\#56](https://github.com/rero/sonar-ui/pull/56) ([sebdeleze](https://github.com/sebdeleze))
- documents: check file permission on brief views [\#54](https://github.com/rero/sonar-ui/pull/54) ([sebdeleze](https://github.com/sebdeleze))
- organisation: change organisation key [\#53](https://github.com/rero/sonar-ui/pull/53) ([sebdeleze](https://github.com/sebdeleze))

## [v0.1.11](https://github.com/rero/sonar-ui/tree/v0.1.11) (2020-03-17)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.1.10...v0.1.11)

**Merged pull requests:**

- documents: display contributors in brief views [\#52](https://github.com/rero/sonar-ui/pull/52) ([sebdeleze](https://github.com/sebdeleze))
- deposit: show spinner during validation [\#51](https://github.com/rero/sonar-ui/pull/51) ([sebdeleze](https://github.com/sebdeleze))
- deposit: update files in editor [\#50](https://github.com/rero/sonar-ui/pull/50) ([sebdeleze](https://github.com/sebdeleze))
- deposit: fix file preview [\#49](https://github.com/rero/sonar-ui/pull/49) ([sebdeleze](https://github.com/sebdeleze))

## [v0.1.10](https://github.com/rero/sonar-ui/tree/v0.1.10) (2020-03-04)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.1.9...v0.1.10)

## [v0.1.9](https://github.com/rero/sonar-ui/tree/v0.1.9) (2020-02-26)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.1.8...v0.1.9)

## [v0.1.8](https://github.com/rero/sonar-ui/tree/v0.1.8) (2020-02-25)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.1.7...v0.1.8)

## [v0.1.7](https://github.com/rero/sonar-ui/tree/v0.1.7) (2020-02-21)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.1.6...v0.1.7)

## [v0.1.6](https://github.com/rero/sonar-ui/tree/v0.1.6) (2020-02-21)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.1.5...v0.1.6)

## [v0.1.5](https://github.com/rero/sonar-ui/tree/v0.1.5) (2020-02-21)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.1.4...v0.1.5)

**Closed issues:**

- Adapt documents brief and detail view after RERODOC imports [\#36](https://github.com/rero/sonar-ui/issues/36)
- Install and configure translations [\#34](https://github.com/rero/sonar-ui/issues/34)

**Merged pull requests:**

- deposit: deposit without file [\#46](https://github.com/rero/sonar-ui/pull/46) ([sebdeleze](https://github.com/sebdeleze))
- project: Spinner background [\#42](https://github.com/rero/sonar-ui/pull/42) ([sebdeleze](https://github.com/sebdeleze))
- deposit: PDF metadata extraction [\#41](https://github.com/rero/sonar-ui/pull/41) ([sebdeleze](https://github.com/sebdeleze))
- project: Configure translations [\#38](https://github.com/rero/sonar-ui/pull/38) ([sebdeleze](https://github.com/sebdeleze))
- documents: Adapt brief and detail views [\#37](https://github.com/rero/sonar-ui/pull/37) ([sebdeleze](https://github.com/sebdeleze))
- project: trigger workflow on pushing pull request [\#35](https://github.com/rero/sonar-ui/pull/35) ([sebdeleze](https://github.com/sebdeleze))

## [v0.1.4](https://github.com/rero/sonar-ui/tree/v0.1.4) (2020-01-13)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.1.3...v0.1.4)

## [v0.1.3](https://github.com/rero/sonar-ui/tree/v0.1.3) (2020-01-09)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.1.2...v0.1.3)

**Closed issues:**

- Implement public search [\#19](https://github.com/rero/sonar-ui/issues/19)

**Merged pull requests:**

- project: configure GitHub actions [\#33](https://github.com/rero/sonar-ui/pull/33) ([sebdeleze](https://github.com/sebdeleze))
- records: integrate public search [\#32](https://github.com/rero/sonar-ui/pull/32) ([sebdeleze](https://github.com/sebdeleze))

## [v0.1.2](https://github.com/rero/sonar-ui/tree/v0.1.2) (2020-01-08)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.1.1...v0.1.2)

**Closed issues:**

- Add public search [\#30](https://github.com/rero/sonar-ui/issues/30)
- Remove public-search and rename admin project [\#18](https://github.com/rero/sonar-ui/issues/18)

**Merged pull requests:**

- project: rename project [\#31](https://github.com/rero/sonar-ui/pull/31) ([sebdeleze](https://github.com/sebdeleze))

## [v0.1.1](https://github.com/rero/sonar-ui/tree/v0.1.1) (2019-12-21)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.1.0...v0.1.1)

**Merged pull requests:**

- project: upgrade ng-core [\#17](https://github.com/rero/sonar-ui/pull/17) ([sebdeleze](https://github.com/sebdeleze))

## [v0.1.0](https://github.com/rero/sonar-ui/tree/v0.1.0) (2019-12-20)

[Full Changelog](https://github.com/rero/sonar-ui/compare/v0.0.2...v0.1.0)

**Fixed bugs:**

- Various changes on deposit [\#15](https://github.com/rero/sonar-ui/issues/15)

**Closed issues:**

- Review a deposit [\#12](https://github.com/rero/sonar-ui/issues/12)
- Publish / submit a deposit [\#10](https://github.com/rero/sonar-ui/issues/10)
- Import metadata from main PDF [\#7](https://github.com/rero/sonar-ui/issues/7)
- Display JSON data [\#6](https://github.com/rero/sonar-ui/issues/6)
- Display preview [\#5](https://github.com/rero/sonar-ui/issues/5)

**Merged pull requests:**

- deposits: various changes [\#16](https://github.com/rero/sonar-ui/pull/16) ([sebdeleze](https://github.com/sebdeleze))
- deposit: review a deposit [\#14](https://github.com/rero/sonar-ui/pull/14) ([sebdeleze](https://github.com/sebdeleze))
- deposit: publish a deposit [\#11](https://github.com/rero/sonar-ui/pull/11) ([sebdeleze](https://github.com/sebdeleze))
- deposit: change view mode [\#9](https://github.com/rero/sonar-ui/pull/9) ([sebdeleze](https://github.com/sebdeleze))
- deposit: populate deposit data from PDF data [\#8](https://github.com/rero/sonar-ui/pull/8) ([sebdeleze](https://github.com/sebdeleze))
- deposit: upload files [\#4](https://github.com/rero/sonar-ui/pull/4) ([sebdeleze](https://github.com/sebdeleze))

## [v0.0.2](https://github.com/rero/sonar-ui/tree/v0.0.2) (2019-11-21)

[Full Changelog](https://github.com/rero/sonar-ui/compare/52d91278166ac5c3ce3b4a4a79529f169cd8e45e...v0.0.2)

**Merged pull requests:**

- application: initialize the application [\#3](https://github.com/rero/sonar-ui/pull/3) ([sebdeleze](https://github.com/sebdeleze))
- project: add commit message template [\#2](https://github.com/rero/sonar-ui/pull/2) ([sebdeleze](https://github.com/sebdeleze))
