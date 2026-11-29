# AI-LOG - Generelles AI-LOG + Umsetzung der Tastatur-Navigation und der ARIA-Label



### Eintrag 1

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 26.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | „Das ist unser Projektstand bis jetzt. Kannst du mir das was zu tun ist auf unseren Projektstand beschrieben sagen?“ |
| **Zweck** | Schnell herausfinden, was zu tun ist und welche Teile des Projektes davon betroffen sind|
| **Übernommen** | Hinweis, dass Track-/Tag-/Level-Filter schon existieren → Option Barrierefreiheit gewählt. |
| **Korrigiert/Abgelehnt** | Es wurde nichts abgelehnt. Hinweise wurden zur Kenntnis genommen und werden im Laufe der Aufgabe im Hinterkopf behalten. |
| **Prüfmethode** | Manuell, Hinweise mit Aufgabenstellung abgeglichen. Es ging vorrangig um ein schnelleres Verständnis der Aufgabenstellung in Bezug auf den derzeitigen Projektstand. | 
 
 ---

  ### Eintrag 2

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 26.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Was kann man sich beim Punkt Barrierefreiheit unter Navigation über die Tastatur und ARIA-Labels vorstellen? |
| **Zweck** | Klärung der Begriffe, sodass die Aufgabe besser verstanden und abgeschätzt werden kann. |
| **Übernommen** | Erklärungen wurden verstanden und es wurde mit diesen weitergearbeitet. |
| **Korrigiert/Abgelehnt** | Es wurde nichts korrigiert oder abgelehnt. |
| **Prüfmethode** | mit Googlesuche abgeglichen | 
 
 ---

 ### Eintrag 3

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 26.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Fangen wir mit Punkt A an. Ich möchte die Navigation über die Tastatur umsetzten. Wie gehe ich hier am besten vor. Fass mir das ganze in einem Markdown zusammen.  |
| **Zweck** | Übersicht für die Umsetzung bekommen.  |
| **Übernommen** | Die Hinweise und Vorschläge werden als Vorlage genommen. Das Markdown dient dazu um leicht auf bestimmte Punkte eingehen zu können und Nachfragen zu stellen. |
| **Korrigiert/Abgelehnt** | Hing vom Vorschlag ab. |
| **Prüfmethode** | Codeteile der Anleitung wurden ausprobiert indem sie eingebaut wurden und im Porgramm getestet wurden. Bei Hinweisen wurde nachgesehen, ob das hier wirklich zutrifft. | 
 
 ---

 
 #### Eintrag 4

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 26.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Du schlägtst vor etwas zu Messen. Ich finde das nicht in der Aufgabestellung. Ist das hier notwendig oder optional? |
| **Zweck** | Abschätzen ob es sich um die aufgabenrelevanten Schritt handelt oder ob das hier optional ist? |
| **Übernommen** | Es wurde bestätigt, dass es optional ist, daher wurde der Schritt für später aufgehoben falls es noch Zeit gibt. |
| **Korrigiert/Abgelehnt** | Schritt 1 wurde abgelehnt bzw. auf später verschoben. |
| **Prüfmethode** | Vergleich mit der eigentlichen Aufgabenstellung.  | 
 
 ---


 
 #### Eintrag 5

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 26.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Wie hoch ist der Aufwand der Umsetztung von der Navigation über die Tastatur auf das Projekt bezogen? |
| **Zweck** | Abschätzung was alles geändert werden muss und wie viel Zeit es in Anspruch nehmen wird. |
| **Übernommen** | Es wurde nicht unbedingt was übernommen. Die Informationen wurden zur Kenntinis genommen. |
| **Korrigiert/Abgelehnt** | Nichts abgelehnt. |
| **Prüfmethode** | keine Prüfmethode | 
 
 ---

 
 #### Eintrag 6

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 27.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Kannst du mir die Tabelle (+Screenshot) aus der Aufgabenstellung als Markdowncode machen?|
| **Zweck** | generieren einer Vorlage für das AI-LOG. |
| **Übernommen** | Die Vorlage wurde eingefügt und wird pro Prompt ausgefüllt. |
| **Korrigiert/Abgelehnt** | es wurde nichts abgeleht|
| **Prüfmethode** | der Markdowncode hat in der Preview die gewünscht Tabelle ergeben | 
 
 ---

  ### Eintrag 7

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 28.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Du schlägst mir vor in src/components/features/SessionCard.vue eine Zeile zu ändern. Ich kann allerdings anhand deiner Angabe nicht erkennen um welche Zeile es geht. Darüberhinaus versteh ich auch nicht was die Änderung hier bewirken/machen soll. Kannst du mir das bitte erklären. |
| **Zweck** | Herausfinden was genau geändert werden soll und um was es hier geht und warum man das hier macht.  |
| **Übernommen** | Die Erklärung wurde gelesen und verstanden. Anhand der gegeben Informationen konne ich die Zeile für die Änderungen im Code finden und ensprechend anpassen.  |
| **Korrigiert/Abgelehnt** | Es wurde nichts abgelehnt. Die Erklärungen machten sinn und der Code hat funktioniert.  |
| **Prüfmethode** | Die App gestartet und getestet, ob die Funktionen, die mit dem Code abgedeckt werden sollten entsprechend funktionieren. (Es ging hier um, dass erkannt wird welche Links Session-Titel sind) | 
 
 ---

 ### Eintrag 8

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 28.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | const NAV_KEYS = ['ArrowDown', 'ArrowUp', 'Home', 'End'] aus deinem Vorschlaf... was ist hiermit Home und End gemeint? |
| **Zweck** | Verstehen des Codes. |
| **Übernommen** | Erklärung zur Kenntnis genommen. |
| **Korrigiert/Abgelehnt** | Home und End wurden am Ende verworfen. Grundsätzlich wäre es nicht verkehrt gewesen, allerdings habe ich mir hier eher was anders vorgestellt. |
| **Prüfmethode** | Die Antwortet von Claude wurde durchgelesen und verstanden. Nach Eigenem Verständis und Vorstellungen passte allersings paar Teile nicht. | 
 
 ---

 ### Eintrag 9

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 28.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Aber das ist jetzt nur für die oben und unten Pfeiltasten oder? Aber wäre es nicht sinnvoller wenn man mit allen Tasten trotzdem navigieren könnte, das die sessions ja auch so angeordnet sind dass man nach oben und unten und nach links und rechts springen kann?|
| **Zweck** | Klärung, wie ich mir diese Technologie vorstelle und gerne programmiert hätte, da der vorherige Vorschlag davon abwich. |
| **Übernommen** | Der davor vorgeschlagene Code wurde geändert. Dieser wurde Großteils übernommen. |
| **Korrigiert/Abgelehnt** | Abgelehnt wurden hiervon nur Teile die ich nicht verstanden habe bzw. wurden diese dann umgeschrieben. |
| **Prüfmethode** | Manuell den Code durchgehen und schauen ob man alles versteht, wenn nicht ändern. Code einsetzten und schauen, ob alles auch funktioniert. | 
 
 ---


 ### Eintrag 10

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 28.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | 
function position(link: HTMLElement) {
  return (link.closest('li') ?? link).getBoundingClientRect()
}
Was passiert hier genau? Und kann man das einfacher machen? |
| **Zweck** | Diese Funktion war nicht klar. Daher wurde versucht sie mit einer zusätzlichen Erklärung zu verstehen und gegebenfalls zu vereinfachen.  |
| **Übernommen** | Die Erklärung wurde gelessen und verstanden. Die Funktion blieb im Code. |
| **Korrigiert/Abgelehnt** | Bei der Vereinfachung der Funktion wurden Teile, wie ?? link dann auf einmal weggelassen. Das würde aber eine wichtige Funktion streichen. Daher wurden diese Vorschläge verworfen. |
| **Prüfmethode** | Wenn der Code verstanden wurden, wurde er verwendet. Getestet wurde in dem der Code eingebaut wurde und die App gestartet wurde.  | 
 
 ---



### Eintrag 11

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 28.11.2026 |
| **Tool** | Copilot (VS Code) |
| **Prompt** | Ich wollte einen Tastatur-Navigation bauen. Hier sollte es möglich sein zwischen den Session Karten also den Raster mit den Pfeiltasten zu navigieren. Ich habe dies getestet. Mit Tab hin und her springen ist möglich aber aber die Pfeiltasten reagieren nicht. Mache ich irgenwas falsch oder habe ich beim Code etwas falsch umgesetzt oder vergessen. Schau dir den Code an und sag mir was das Problem ist. Änder noch ncihts ich würde es mir davor gerne seöbst ansehen. |
| **Zweck** | (Context: Nachdem alles eingebaut war, funktionierte aber das Springen mit den Tasten nicht. Daher Fehlersuche.) Den Copilot über den Code drüberschauen lassen, um den unterlaufenen Fehler schnell zu finden. |
| **Übernommen** | Die Hinweise wurden durchgesehen und verstanden. |
| **Korrigiert/Abgelehnt** | Es wurde nichts abgelehnt. |
| **Prüfmethode** | Wenn es verstanden wurde, wurde es übernommen. | 
 
 ---

### Eintrag 12

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 28.11.2026 |
| **Tool** | Copilot (VS Code) |
| **Prompt** | Löse diese Probleme nun im Code bitte. |
| **Zweck** | Schnelles korrigieren des Codes. |
| **Übernommen** | Die Korrekturen waren sinnvoll und wurden übernommen. |
| **Korrigiert/Abgelehnt** | Es wurde nichts abgelehnt. |
| **Prüfmethode** | Dannach nochmal die Stellen durchgesehen und geschaut ob alles passt. |
 
 
 ---

 ### Eintrag 13

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 28.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Wie aufwendig sind die ARIA-Labels? |
| **Zweck** | Einschätzung des Umfanges und de Aufwandes.  |
| **Übernommen** | Informationen verstanden und zu Kenntnis genommen. |
| **Korrigiert/Abgelehnt** | Es wurde nichts abgelehnt. |
| **Prüfmethode** | Es wurde nichts geprüft. |


 ### Eintrag 14

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 28.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Kannst du mir die Umsetzung für diese die Aria-Labels nochmal zusammenfassen. So quasi wie eine Anleitung. |
| **Zweck** | Übersicht über die einzelnen Schritte bekommen und Idee wie das ganze zum umsetzen ist. |
| **Übernommen** | Die Vorschläge für die einzelenen Teile, wo was geänert werden muss wurden übernommen. |
| **Korrigiert/Abgelehnt** | Es wurde nichts abgelehnt. |
| **Prüfmethode** | Code hat funktioniert und die Technologie hat auch in der App funktioniert. |


### Eintrag 15

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 28.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Wie schalte ich die Windowssprechausgabe ein? |
| **Zweck** | Schnell die entsprechenden Einstellungen finden. |
| **Übernommen** | Informationen übernommen. |
| **Korrigiert/Abgelehnt** | Es wurde nichts abgelehnt. |
| **Prüfmethode** | Das Tastenkürzel funktionierte. Grundsätzlich war hier die Idee den Code für die Aria-Labels mit der Windowssprachausgabe zu testen. Das hat auch funktioniert, es wurde das tonlich ausgegeben, das ausgegeben werden sollte. |


### Eintrag 16

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 28.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Mir sind paar sachen beim Testen aufgfallen: Die Sprachausgabe läuft ist es normal dass die Felder der Sprachausgabe und das Tab feld hier beim Scrollen auseinanderläuft. Weiters lässt sich wenn die Sprachausgabe aktiviert ist nicht mehr zwischen den Überschriften mit den Pfeiltasten hin und her springen. Es werden dann von dem Sprachausgabesystem immer die einzelnen Buchstaben genommen. |
| **Zweck** | Klären ob das normal ist oder ob es an meinem Code liegt. |
| **Übernommen** | Die Erklärung der AI hat gezeigt, dass das Problem nicht im Code liegt, sondern dass hier einfach ein Feld vom Programm und eines vom Betriebssystem erzeugt wird. Auch die Pfeiltastenfunktion wird bevor sie das Programm verwenden kann abgefangen und ist hier normal. |
| **Korrigiert/Abgelehnt** | Der Code ist aus Zeit Gründen fürs erste mal so belassen worden. Es handelt sich hierbei aber um Punkte für die es sich lohnen würde nach einer Lösung zu suchen. |
| **Prüfmethode** | Die Prüfmethode war die AI selbst, die mein Problem mit den Code abgeglichen hat, um festzustellen, ob hier was schiefgelaufen ist oder alles passt. |


### Eintrag 17

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 29.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Schau dir das AI-Log von Doris an (AI-LOG-Hochenauer.md). Ich habe bereits drübergelesen. Inhaltlich finde ich es sehr gut. Sie hat die Punkte meiner Meinung nach super beschrieben und man kann diesen auch gut folgen. Siehst du das auch so? In einem Teil wird auf Codezeilen referenziert, kannst du mir sagen, ob diese nach meinen Änderungen noch passen? |
| **Zweck** | Nochmal eine zweite Meinung bekommen und schauen ob inhaltlich noch alles passt. |
| **Übernommen** | Die AI hatte eine sehr ähnliche Meinung. Sie sagte allerdings, dass die verwendeten Zeilennummern, auf Grund von meinen Änderungen nicht mehr passen und ausgebessert werden müssen. Diese Information habe Ich weitergegeben. |
| **Korrigiert/Abgelehnt** | Es wurde nichts abgelehnt. Die Zeilen die sich geändert haben wurden nachgeprüft und korrigiert. |
| **Prüfmethode** | Manuell den Vorschlag von AI mit dem eigenen Code abgeglichen und dadurch beschlossen welche Änderungen gemacht werden sollten.  |


### Eintrag 18

| **Feld** | **Inhalt** |
|---|---|
| **Datum** | 29.11.2026 |
| **Tool** | Claude (Anthropic) |
| **Prompt** | Wie gehe ich beim Testen von Linter am besten vor. Dieser wurde Doris umgesetzt. Ich teste nur ob dieser bei mir auch funktioniert. Hierbei nutze ich VS Code. Gib mir eine kurze Anleitung wie ich das so einfach wie möglich testen kann. |
| **Zweck** | Schnelles testen, ob die Funktion auch bei mir funktioniert, was der Sinn der Umsetzung wäre. |
| **Übernommen** | Die einzelenen Schritte für das Testen durchgegangen und dabei Screenshots gemacht. |
| **Korrigiert/Abgelehnt** | Es wurde keiner der Schritte abgelehnt da alle sehr logisch scheinten und nachvorllziehbar waren. |
| **Prüfmethode** | Die Befehle haben funktioniert und die erwarteten Ergebnisse geliefert.  |