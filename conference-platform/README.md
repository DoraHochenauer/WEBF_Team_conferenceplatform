# ConFlare – Konferenzplattform

Vue 3 + Vite + vue-router + TypeScript

## Voraussetzungen

Node.js 22.18+ oder 24.12+

## Starten

Alle Befehle im Ordner `conference-platform/` :

```sh
npm install
npm run dev
```

Die App läuft dann unter http://localhost:5173 und lädt Änderungen automatisch neu.

## Rendering-Entscheidung (Session-Übersicht)

Die Übersicht (`src/views/ProgramView.vue`) wird per CSR gerendert
(ADR-0005, Abschnitt 3). Die Konferenzdaten werden über `useConferenceData()`
beim Build aus `conference-data.json` eingebunden, das Filtern nach Track, Tag
und Level (UND-verknüpft) passiert im Browser über `computed`, ohne
Server-Anfrage. Der Filterzustand steht in der URL (z. B. `/?track=ai-dx&day=2026-09-15`),
damit gefilterte Ansichten teilbar sind.

Theoretisch wäre SSG für die Liste + Filtern im Client ideal (besseres SEO).
Wir bleiben bei Vue + Vite (ADR-0004).

## Rendering-Entscheidung (Speaker-Profile)

Die Speaker-Übersicht (`/speakers`) und die Profilseiten (`/speakers/:id`)
werden per CSR gerendert (ADR-0005, Abschnitt 1). Die Profilseite holt den
Speaker und seine Sessions über `useConferenceData()` anhand der ID aus der URL.
Unbekannte IDs zeigen die Not-Found-Seite. Theoretisch wäre SSG ideal, weil die
Daten für alle gleich sind und sich nicht ändern.



## AI-Reflexion (Lisa Hoffmann)

### Was hat euch beim AI-Einsatz in diesem Schritt am meisten überrascht positiv oder negativ — und warum?
  
Besonders positiv ist, das die AI vor allem schwierige Inhate einfach und verständlich anhand des eigentlichen Projektstandes erklären kann. Das macht es oft einfacher gewisse Inhalte zu verstehen und nachzuvollziehen. 
Negativ hat mich überrascht, dass die AI mir auch wenn sie den Code kannte für die Tastatur Navigation und ARIA-Labels eine Lösung bereitgestellt hat die eigentlich Stellenweise auseinander läuft. (Im AI-Log ist das Problem hier etwas näher beschrieben.) Ich hätte mir hier etwas anderes erwartet. Aber es hat aufgezeigt, auch wenn der Code fehlerfrei ist und auch ohne Warunungen durch den Linter geht, das noch lange nicht heißt, dass dieser sich auch so verhält, wie man sich das erwarten würde. 



### Eine konkrete Stelle, an der ihr einen AI-Vorschlag bewusst abgelehnt oder stark verändert habt — was war der Auslöser?

Die AI hatte mir bei der Tastatur-Navigation eigentlich zuerst einen ganz andere Richtung vorgeschlagen, die ich aber hier nicht wirklich als passen empfunden hatte. Der Vorschlag hätte wahrscheinlich funktioniert, aber entsprach nicht dem, was ich umsetzten wollte. Dadurch dass ich den vorgeschlagenen Code durchgegangen bin und mir durchgedacht hatte bevor ich ihn in das Projekt eingebaut habe, konnte ich meine Erwartungen gegenüber der AI klarstellen und dann konnte auch eine entsprechende Lösung gefunden werden. Aber auch hier, eine entsprechende Prüfungen, ist wichtig. 


### Wo würdet ihr AI künftig bewusst nicht einsetzen — und warum nicht?

Bei der Plaung bleibe ich dabei, dass ich diese selbst mache. Höchstens Meinung und Vorschläge würde ich mir von der AI holen. 
Als Hilfestellung und Dokumentation gerade bei Komplexen aufgaben würde ich es weiterhin einsetzten.

Die Planung was genau umgesetzt werden soll, werde weiterhin ich selbst manuell machen. Die AI wird hierbei höchstens für Vorschläge oder Abschätzungen dazugeholt. Bevor die Planung nicht abgeschlossen ist, werden ich die AI nicht mehr anweisen etwas davor zu erarbeiten. Diese Aufgabe hat gezeigt, dass klarstellen, was man möchte von Anfang an wichtig ist. 

## AI-Reflexion (Doris Hochenauer)


i. Was hat dich beim AI-Einsatz am meisten überrascht, und warum?

Hook-Fehler: Der Pre-Commit-Hook lief im Terminal, in GitHub Desktop hat er aber jeden Commit blockiert (Aufruf landete in WSL). AI Standard passte nicht zu einer anderen Umgebung, und erst ein Commit von einem anderen PC hat es gezeigt.

ii. Welchen AI-Vorschlag hast du bewusst abgelehnt oder stark verändert, und was war der Auslöser?

Abgelehnt: flat/recommended, ersetzt durch flat/essential.
Der erste Lint-Lauf brachte rund 80 reine Formatierungsmeldungen. Dabei gehen echte Fehler unter.

iii. Wo würdest du AI künftig bewusst nicht einsetzen, und warum nicht?

ADRs und Architektur-Entscheidungen.
Nachweise und Tests der eigenen Umgebung = die AI kennt meine Umgebung nicht, das hat i gezeigt.

## Schlussanmerkung AI-Reflexion (Team)

Wir beide finden, dass in der Planungsphase eine AI Vorschläge geben und beraten kann aber die Entscheidung sollte man selbst treffen. Die AI kennt die Umgebungen und Anforderungen nicht so gut einschätzen wie ein Mensch. 

Auch manuelle Tests sind notwendig weil die Vorschläge teilweise nicht mit der Umgebung oder der eigenen Erwartung zusammen passen.




