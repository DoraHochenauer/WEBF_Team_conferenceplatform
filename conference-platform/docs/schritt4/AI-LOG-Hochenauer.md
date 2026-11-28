# AI-LOG – Aufgabe B: Linter als Qualitäts-Gate

**Projekt:** `conference-platform` (Vue 3.5 + TypeScript 6, Vite 8, PWA, Node 24, GitHub)
**Besonderheit:** Das Git-Repository liegt eine Ebene **über** dem Projektordner (`WEBF_Team_conferenceplatform/conference-platform`).
**Ziel:** ESLint als verbindliches Gate für AI-generierten und handgeschriebenen Code. Lokal blockiert ein Pre-Commit-Hook (husky) jeden Commit, sobald ESLint oder die Typprüfung (`vue-tsc`) einen Fehler meldet.

---

## Eintrag 1 – Ist-Analyse und Toolwahl

| Feld | Inhalt |
|---|---|
| **Datum** | 27.11.2026, 16:00 |
| **Tool** | Claude (claude.ai) |
| **Prompt** | „Ich habe ein Vue-3-Projekt mit TypeScript und Vite (erstellt mit `create-vue`), bisher **ohne** Linter. Ich will einen Linter als Qualitäts-Gate einführen, das auch AI-generierten Code abfängt. Vergleiche ESLint (mit `eslint-plugin-vue` und `@vue/eslint-config-typescript`) mit Biome für genau diesen Zweck. Kriterien: (1) Unterstützung von `.vue`-Single-File-Components inkl. Template, (2) Regeln gegen `any`, fehlende Rückgabetypen, unbenutzte Variablen und Magic Numbers, (3) Einbindung in einen Pre-Commit-Hook. Antworte als Tabelle und nenne explizit, wo du dir bei Versionsständen unsicher bist.“ |
| **Zweck** | Eine begründete Entscheidung für ein Tool treffen, statt dem ersten Vorschlag der KI zu folgen. |
| **Übernommen** | Die Vergleichstabelle als Entscheidungsgrundlage. Kernargument: `eslint-plugin-vue` prüft auch den `<template>`-Teil (z. B. unbenutzte Komponenten), und `@vue/eslint-config-typescript` ist genau das Setup, das `create-vue` selbst vorschlägt. |
| **Korrigiert/Abgelehnt** | Die KI behauptete, Biome unterstütze `.vue`-Dateien „vollständig“. Das habe ich in der Biome-Dokumentation (Seite „Language support“) nachgelesen: Biome unterstützt Vue-Dateien seit v2.3 inklusive Template, diese Unterstützung ist dort aber ausdrücklich als **experimentell** bezeichnet und muss erst mit `html.experimentalFullSupportEnabled` eingeschaltet werden. Für ein verbindliches Gate wollte ich mich nicht auf eine experimentelle Funktion verlassen. **Entscheidung:** ESLint 9 + `eslint-plugin-vue` + `@vue/eslint-config-typescript`. |
| **Prüfmethode** | Manuelles Review gegen die Primärquellen: eslint.org, eslint.vuejs.org (Regelübersicht `eslint-plugin-vue`), typescript-eslint.io, biomejs.dev (Sprachunterstützung). |

---

## Eintrag 2 – Lint-Konfiguration erstellen

| Feld | Inhalt |
|---|---|
| **Datum** | 27.11.2026, 16:04 |
| **Tool** | Claude Code |
| **Prompt** | „Erstelle eine `eslint.config.js` (Flat Config, kein `.eslintrc`) für dieses Vue-3-Projekt mit `defineConfigWithVueTs` aus `@vue/eslint-config-typescript` und `eslint-plugin-vue`. Anforderungen: `no-explicit-any` als error; fehlende Rückgabetypen bei Funktionen als error; `no-unused-vars`; `no-magic-numbers` in der TS-Variante mit sinnvollen Ausnahmen; `no-console` und `no-debugger`; unbenutzte Vue-Komponenten als Fehler. Alle Regeln auf `error`, nicht `warn`. Generierte Ordner (`dist`, PWA-Output) und `docs/` sollen ignoriert werden. Kommentiere jede Regelgruppe mit dem Grund.“ |
| **Zweck** | Den Regelsatz erstellen, der Typlücken und typische AI-Smells (unbenutzte Imports, Magic Numbers, Debug-`console.log`, fehlende Rückgabetypen) erkennt. |
| **Übernommen** | Grundstruktur mit `defineConfigWithVueTs`, `globalIgnores`, `vueTsConfigs.recommended` und dem eigenen Block `app/quality-gate` mit den Gruppen „Typen“ und „AI-Smells“: `no-explicit-any`, `explicit-function-return-type` (mit `allowExpressions: true`, damit Callbacks wie in `.map()` keinen eigenen Typ brauchen), `no-unused-vars`, `no-magic-numbers`, `no-console`, `no-debugger`, `vue/no-unused-components`. |
| **Korrigiert/Abgelehnt** | **(a)** Die KI wählte `pluginVue.configs['flat/recommended']`. Das enthält zusätzlich reine Formatierungsregeln und erzeugte **80 Meldungen**, die nichts mit Qualität zu tun haben (34× `vue/max-attributes-per-line`, 22× `vue/singleline-html-element-content-newline`, 19× `vue/html-indent`, 5× `vue/multiline-html-element-content-newline`). Ich habe auf `flat/essential` gewechselt (nur echte Vue-Fehler) – das ist auch der Standard von `create-vue`. **(b)** Die KI schlug `vueTsConfigs.recommendedTypeChecked` vor. Ich habe es getestet: Es läuft ohne Zusatzkonfiguration, verlängert den Lint-Lauf aber von ca. 8 auf ca. 12 Sekunden – bei jedem Commit. Dabei meldete es **3 zusätzliche Fehler**: 2× `no-floating-promises` in `ProgramView.vue` (`router.replace(...)` ohne `await`, Zeilen 34 und 69) und 1× `no-misused-promises` in `useConferenceData.ts` (Zeile 36: `fetch` als Event-Listener gibt ein Promise zurück). **Entscheidung:** vorerst `recommended`; die 3 Stellen sind als bekannte Lücke im Fazit festgehalten. **Folge:** Typ-basierte Regeln wie `no-unsafe-member-access` oder `no-floating-promises` sind nicht aktiv – siehe Eintrag 5. **(c)** Die KI hat in der Ignore-Liste nur `docs/` eingetragen und den Build-Ordner vergessen. Weil ESLint 9 auch `.js`-Dateien prüft, meldete der erste Lauf **1222 Fehler** im Build-Output von Vite und `vite-plugin-pwa` (`dist/assets/index-*.js`: 1108, `dist/workbox-*.js`: 109, `dist/sw.js`: 5). Ergänzt: `**/dist/**`, `**/dev-dist/**` (falls der PWA-Dev-Modus später aktiviert wird) und `**/coverage/**`. **(d)** Bei `no-magic-numbers` hat die KI `[0, 1, 100, 1000]` ignoriert. Ich habe auf `[0, 1, -1]` plus `ignoreArrayIndexes: true` reduziert – 100 und 1000 sind fachlich bedeutsam und gehören in benannte Konstanten. |
| **Prüfmethode** | `npx eslint --print-config src/main.ts` zeigt, dass alle eigenen Regeln auf Severity 2 (error) stehen. Der erste Lauf von `npm run lint` lieferte 1240 Befunde (1222 davon in `dist/`, siehe c). Nach der Korrektur der Ignore-Liste blieben **18 Befunde** im Bestandscode: 16× `explicit-function-return-type` und 2× `no-unused-vars` (unbenutzte Imports in `MyProgramView.vue` und `SessionDetailView.vue`). Diese habe ich in Eintrag 3 bearbeitet. |

---

## Eintrag 3 – Befunde im Bestandscode beheben

| Feld | Inhalt |
|---|---|
| **Datum** | 27.11.2026, 16:05 |
| **Tool** | Claude Code |
| **Prompt** | „Behebe die ESLint-Fehler in `src/`. Regeln: Ergänze fehlende Rückgabetypen mit konkreten Typen, verwende **nie** `any` und keine Typ-Assertions (`as X`). Für Composables mit vielen Rückgabewerten lege ein eigenes Interface an. Unbenutzte Imports werden entfernt. Füge **keine** `eslint-disable`-Kommentare ein und senke keine Regel auf `warn`. Liste am Ende jede Datei mit den Änderungen auf.“ |
| **Zweck** | Den Bestandscode gate-konform machen, bevor der Hook aktiv wird – ohne die Regeln aufzuweichen oder Probleme zu verstecken. |
| **Übernommen** | Alle 18 Fixes in 7 Dateien, u. a. die Interfaces `ConferenceDataApi` (in `useConferenceData.ts`) und `MyProgramApi` (in `useMyProgram.ts`), `Promise<void>` für `loadConferenceData`, `WritableComputedRef<string>` für `useQueryFilter` in `ProgramView.vue`, `: void` für Event-Handler wie `toggleSaved` und `resetFilters` sowie das Entfernen der unbenutzten Imports `useConferenceData` und `formatDay`. |
| **Korrigiert/Abgelehnt** | **(a)** Beim ersten Versuch schrieb die KI `useConferenceData(): ReturnType<typeof useConferenceData>`. Das ist zirkulär – `vue-tsc` meldete, dass die Funktion in ihrem eigenen Rückgabetyp referenziert wird. Ich habe stattdessen das explizite Interface `ConferenceDataApi` verlangt. **(b)** Die KI schlug vor, `explicit-function-return-type` auf `warn` zu setzen, „weil Vue-Composables üblicherweise inferiert werden“. Abgelehnt – das widerspricht dem Ziel der Aufgabe, und durch `--max-warnings 0` hätte es ohnehin nichts geändert außer Verwirrung. **(c)** Die KI wollte auch jeden Arrow-Callback (z. B. in `.filter()` und `.map()`) mit Rückgabetyp versehen. Nicht übernommen, weil `allowExpressions: true` das bewusst erlaubt und der Diff sonst unnötig groß geworden wäre. |
| **Prüfmethode** | `npm run lint` meldet 0 Probleme, `npm run type-check` meldet 0 Fehler. Den gesamten Diff (`git diff -- src/`) habe ich manuell Zeile für Zeile reviewt, dabei sind (a) und (c) aufgefallen. `git grep "eslint-disable"` liefert 0 Treffer. Da das Projekt **keine Unit-Tests** hat, habe ich die betroffenen Funktionen in der laufenden App (`npm run dev`) manuell geprüft: Programmfilter setzen und zurücksetzen, Session speichern/entfernen, „Mein Programm“ und Session-Detailseite aufrufen. |

---

## Eintrag 4 – Block-Mechanismus: Pre-Commit-Hook

| Feld | Inhalt |
|---|---|
| **Datum** | 27.11.2026, 16:07 |
| **Tool** | Claude Code |
| **Prompt** | „Richte in diesem Repo einen Pre-Commit-Hook mit husky (v9) ein, der bei ESLint-Fehlern oder -Warnungen den Commit abbricht. Zusätzlich soll die Typprüfung `npm run type-check` (vue-tsc) laufen. Achtung: Das `.git`-Verzeichnis liegt eine Ebene über dem Ordner mit der `package.json`. Erkläre, wie ein Entwickler das Gate umgehen könnte und wie man das verhindert.“ |
| **Zweck** | Den Linter vom Hilfsmittel zum Gate machen, das Fehler tatsächlich blockiert und nicht nur anzeigt. |
| **Übernommen** | husky v9 als devDependency, Script `"lint": "eslint . --max-warnings 0"` (auch Warnungen blockieren) und der Hinweis der KI, dass `git commit --no-verify` den Hook umgeht. |
| **Korrigiert/Abgelehnt** | **(a)** Die KI verwendete trotz Hinweis den Standardweg `npx husky init` mit `"prepare": "husky"`. Weil `.git` im übergeordneten Ordner liegt, gab husky bei `npm install` nur die Meldung „.git can't be found“ aus – `npm install` lief trotzdem erfolgreich durch, der Hook wurde aber **stillschweigend nicht installiert**. Aufgefallen ist das erst, weil `git config core.hooksPath` leer war. Korrigiert auf `"prepare": "cd .. && husky conference-platform/.husky"` (Vorgehen laut husky-Doku für Unterordner-Projekte). **(b)** `husky init` legt in `.husky/pre-commit` automatisch die Zeile `npm test` an. Unser Projekt hat **kein** `test`-Script – jeder Commit wäre mit „Missing script: test“ gescheitert, also auch korrekte. Ersetzt durch `npm run lint` und `npm run type-check`. **(c)** Der Hook läuft im Repo-Root, nicht im Projektordner. Ohne `cd conference-platform` als erste Zeile fand npm die `package.json` nicht. **(d)** Die KI schlug zusätzlich lint-staged vor. Abgelehnt: Das Projekt ist klein genug, dass ein Lint-Lauf über alles nur wenige Sekunden dauert, und so werden auch Fehler in nicht geänderten Dateien sichtbar. |
| **Prüfmethode** | `git config core.hooksPath` liefert `conference-platform/.husky/_` → husky ist korrekt registriert. `cat .husky/pre-commit` enthält `cd conference-platform`, `npm run lint` und `npm run type-check`. Funktionsnachweis siehe Eintrag 5. |

**Hook `conference-platform/.husky/pre-commit` nach diesem Eintrag** (später geändert, siehe Eintrag 6):

```sh
# Qualitäts-Gate: Commit wird abgebrochen, sobald ESLint oder die Typprüfung einen Fehler meldet
cd conference-platform
npm run lint
npm run type-check
```

---

## Eintrag 5 – Nachweis: bewusst fehlerhafter Commit wird geblockt

| Feld | Inhalt |
|---|---|
| **Datum** | 27.11.2026, 16:20 |
| **Tool** | Claude (claude.ai) |
| **Prompt** | „Schreibe eine minimale TypeScript-Datei für mein Vue-Projekt, die gezielt gegen diese Regeln verstößt: `no-explicit-any`, `explicit-function-return-type`, `no-unused-vars`, `no-magic-numbers`, `no-console`. Sie soll syntaktisch gültig sein, damit wirklich der Linter blockiert und nicht der Parser. Sag mir vorher, welche Fehler ESLint melden wird.“ |
| **Zweck** | Einen reproduzierbaren Testfall erstellen, mit dem nachgewiesen wird, dass das Gate tatsächlich blockiert – und prüfen, ob die Vorhersage der KI stimmt. |
| **Übernommen** | Die Testdatei `src/utils/bad-example.ts` unverändert übernommen (5 Zeilen). |
| **Korrigiert/Abgelehnt** | **(a)** Die KI sagte **7 Fehler** voraus, ESLint meldete aber nur **5**. Nicht gemeldet wurden: `42` in `const unused = 42` – `no-magic-numbers` erlaubt Zahlen, die direkt einer Konstante zugewiesen werden (das ist ja genau die gewünschte „benannte Konstante“) – und `no-unsafe-member-access` bei `session.end`, weil wir bewusst nur `recommended` statt `recommendedTypeChecked` verwenden (Eintrag 2b). Die KI kannte unsere Config nicht im Detail und hat die Standardwerte angenommen. **(b)** Abgelehnt habe ich den Vorschlag, die Datei dauerhaft als „Gate-Test“ im Repo zu behalten. Sie würde jeden weiteren Commit blockieren. Die Datei wurde nur zum Test angelegt und danach gelöscht. |
| **Prüfmethode** | **Runtime-Check lokal:** `git commit` wird mit Exit-Code 1 abgebrochen, `git log` zeigt keinen neuen Commit (Log unten). **Gegenprobe:** Nach dem Löschen der Datei laufen `npm run lint` und `npm run type-check` mit Exit-Code 0 durch. Das Gate blockiert also gezielt und nicht pauschal. |

### Testdatei `src/utils/bad-example.ts`

```ts
export function sessionLength(session: any) {
  const unused = 42
  console.log('debug')
  return session.end - session.start + 15
}
```

### Log lokal (Pre-Commit-Hook)

```
$ git add conference-platform/src/utils/bad-example.ts
$ git commit -m "test: bewusst fehlerhafter Commit"

> conference-platform@0.0.0 lint
> eslint . --max-warnings 0


C:\Users\dorish25\Uebung\WEBF_Team_conferenceplatform\conference-platform\src\utils\bad-example.ts
  1:8   error  Missing return type on function              @typescript-eslint/explicit-function-return-type
  1:40  error  Unexpected any. Specify a different type     @typescript-eslint/no-explicit-any
  2:9   error  'unused' is assigned a value but never used  @typescript-eslint/no-unused-vars
  3:3   error  Unexpected console statement                 no-console
  4:40  error  No magic number: 15                          @typescript-eslint/no-magic-numbers

✖ 5 problems (5 errors, 0 warnings)

husky - pre-commit script failed (code 1)
$ echo $?
1
$ git log --oneline -1
784e276 Startet coding Keyboard-Navigation   ← kein neuer Commit
```

### Gegenprobe nach dem Löschen der Testdatei

```
$ rm conference-platform/src/utils/bad-example.ts
$ npm run lint

> conference-platform@0.0.0 lint
> eslint . --max-warnings 0

$ echo $?
0
$ npm run type-check

> conference-platform@0.0.0 type-check
> vue-tsc --build

$ echo $?
0
```

---

## Eintrag 6 – Hook scheitert beim Commit über GitHub Desktop

| Feld | Inhalt |
|---|---|
| **Datum** | 27.11.2026, 16:47 |
| **Tool** | Claude Code |
| **Prompt** | „Warum schlägt der Commit fehl? Im Terminal läuft der Pre-Commit-Hook durch, in GitHub Desktop bricht der Commit ‚Linter implementiert‘ mit dieser Meldung ab:“ + Screenshot der Fehlermeldung: `wsl: Failed to translate 'Z:\MinGw\mingw64\bin'`, `/bin/bash: C:/Program Files/nodejs/npm: No such file or directory`, `husky - pre-commit script failed (code 127)` |
| **Zweck** | Herausfinden, warum der Hook einen Commit mit **fehlerfreiem** Code blockiert – im Terminal (Git Bash) lief derselbe Hook problemlos durch. |
| **Übernommen** | **Diagnose:** GitHub Desktop verwendet ein eigenes, abgespecktes Git, das zwar `sh`, aber **kein `bash`** enthält. Der Hook rief `npm run lint` auf; `npm` ist unter Windows ein Shell-Skript mit `#!/usr/bin/env bash`. Weil im Git von GitHub Desktop kein bash vorhanden ist, fand `env` als erstes `C:\Users\…\WindowsApps\bash.exe` – das ist **WSL**. WSL kann den Windows-Pfad `C:/Program Files/nodejs/npm` nicht auflösen → „No such file or directory“, Code 127 („Befehl nicht gefunden“). Die `wsl: Failed to translate`-Zeile ist nur eine harmlose Begleitmeldung. **Lösung:** Der Hook ruft `eslint` und `vue-tsc` jetzt direkt auf statt über `npm run`. husky legt `node_modules/.bin` automatisch in den PATH, und die Programme dort brauchen nur `sh` (Hook siehe unten). |
| **Korrigiert/Abgelehnt** | Nichts abgelehnt. **Bewusst in Kauf genommen:** Die Befehle stehen jetzt doppelt – als Scripts `lint`/`type-check` in der `package.json` (für den manuellen Aufruf) und direkt im Hook. Ein Kommentar im Hook verweist darauf, dass beide gleich bleiben müssen. **Eigene Erkenntnis:** Mein Test in Eintrag 5 lief nur in Git Bash. Dass das Gate in der Git-Umgebung, mit der ich tatsächlich committe, gar nicht funktioniert, habe ich erst beim echten Commit gemerkt. |
| **Prüfmethode** | **Reproduziert:** `git hook run pre-commit` mit dem Git aus GitHub Desktop (`…\GitHubDesktop\app-3.6.11\resources\app\git\cmd\git.exe`) → derselbe Fehler, Exit-Code 127. Im Ordner dieses Gits gibt es `sh.exe` und `env.exe`, aber kein `bash.exe`. **Nach dem Fix, jeweils mit dem Git von GitHub Desktop und mit Git Bash:** mit der Testdatei aus Eintrag 5 → blockiert, Exit-Code 1, dieselben 5 Fehler; ohne Testdatei → Exit-Code 0. **Runtime-Check:** Der Commit `b143737 Linter implementiert` ging danach über GitHub Desktop durch; der Hook lief dabei mit. |

**Hook `conference-platform/.husky/pre-commit` nach diesem Eintrag:**

```sh
# Qualitäts-Gate: Commit wird abgebrochen, sobald ESLint oder die Typprüfung einen Fehler meldet
cd conference-platform
# Direkt aufrufen statt "npm run ...": Das npm-Startskript braucht bash, das im Git von
# GitHub Desktop fehlt (dort landet der Aufruf in WSL und scheitert mit Code 127).
# husky legt node_modules/.bin automatisch in den PATH. Gleiche Befehle wie "lint" und "type-check" in package.json.
eslint . --max-warnings 0
vue-tsc --build
```

---

## Fazit

- **Gate-Kette:** ESLint (0 Warnungen erlaubt) und `vue-tsc --build` laufen im Pre-Commit-Hook. Ein Commit mit Lint- oder Typfehler ist lokal nicht möglich.
- **Bekannte Lücke:** Der Hook lässt sich mit `git commit --no-verify` umgehen, und es gibt (noch) **keine CI** im Repository. Der nächste Schritt wäre ein GitHub-Actions-Workflow mit `npm ci`, `npm run lint` und `npm run type-check` plus Branch Protection auf `main` („Require status checks to pass“). Erst dann ist das Gate auch gegen bewusstes Umgehen abgesichert.
- **Bekannte Lücke 2:** Weil nur `recommended` statt `recommendedTypeChecked` aktiv ist, bleiben 3 nicht behandelte Promises unentdeckt (`ProgramView.vue` Zeilen 34 und 69, `useConferenceData.ts` Zeile 36). Sie sollten behoben und danach der strengere Regelsatz aktiviert werden.
- **Häufigste KI-Fehler in diesem Task:** Standardrezepte, die nicht zum Projekt passen (`husky init` mit `npm test` und `.git` im falschen Ordner), ein vergessener Build-Ordner in der Ignore-Liste (1222 Fehlmeldungen), zu laute Regelsätze (`flat/recommended`), Aufweichungen des Gates (`warn` statt `error`) und ein zirkulärer Typ (`ReturnType<typeof …>`). Gefunden wurden sie durch Ausführen (`npm run lint`, `vue-tsc`), Nachprüfen (`git config core.hooksPath`), Lesen der Doku und Diff-Review – keiner wäre durch bloßes Durchlesen der KI-Antwort aufgefallen. Besonders tückisch: Der husky-Fehler hat nichts zum Abbruch gebracht, sondern das Gate einfach still ausgeschaltet.
- **Testumgebung = Arbeitsumgebung:** Das Gate hat im Terminal funktioniert, in GitHub Desktop aber jeden Commit blockiert – auch fehlerfreie (Eintrag 6). Ein Gate muss in der Umgebung getestet werden, in der tatsächlich committet wird, sonst ist der Nachweis nur halb so viel wert.
- **Lerneffekt:** Auch die Vorhersage der KI zum Testfall war falsch (7 statt 5 Fehler), weil sie die eigene Konfiguration nicht genau kannte. Prompts mit expliziten Verboten („kein `eslint-disable`“, „kein `warn`“) helfen, garantieren aber nichts. Ausführen und Review bleiben notwendig.
