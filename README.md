# Aflaaddiepgang Rijn en Waal

Rekenpagina voor de maximale aflaaddiepgang, op basis van waterstand en voorspelling bij passage.

## Hoe het werkt
- `index.html` is de pagina. Actuele standen haalt de telefoon zelf op bij PEGELONLINE (WSV).
- `haal-voorspelling.mjs` haalt elk uur de voorspelling op (Hochwasservorhersagezentrale Rheinland-Pfalz) en zet die in `voorspelling.json`. Dat gebeurt automatisch via `.github/workflows/voorspelling.yml`.

## Handleiding
- Kies van, naar en vertrektijd. **Voorzichtig** rekent met de ondergrens van de voorspelling, **Verwacht** met het midden.
- Fehltiefen: de centrale waarde geldt voor iedereen. Vul je zelf iets in, dan geldt de hoogste van de twee, alleen op je eigen toestel.
- Klopt je positie onderweg niet, pas dan de snelheidscorrectie aan of kies als vertrekpunt waar je nu bent.

## Als app op je telefoon
- iPhone: open de link, tik op Deel en kies **Zet op beginscherm**.
- Android: open het menu van Chrome en kies **App installeren** of **Toevoegen aan startscherm**.

## Vuistregels wijzigen
Alle regels staan in `regels.json` en gelden voor iedereen die de pagina opent.
1. Open `regels.json` op GitHub en klik op het potlood.
2. Pas de waarde aan: `streefdiepte`, `olr` of `fehltiefe` (tijdelijke ondiepte) per pegel, of `plus` per haven.
3. Verhoog `versie` en zet de `datum` op vandaag. Zijn de regels goedgekeurd, zet `status` dan op `vastgesteld`.
4. Klik op **Commit changes**. Na een paar minuten heeft iedereen de nieuwe regels.

Klopt het bestand niet, dan geeft de pagina geen advies en meldt hij wat er fout is. Onder **History** staat elke wijziging, met wie en wanneer.

Snelheden en posities staan bij `POS` in `index.html`.

## Werkt de voorspelling niet?
Open het tabblad **Actions**, kies **Voorspelling ophalen** en klik **Run workflow**. Een rood kruis toont waar het misgaat.

## Grenzen
Waal: afgeleid van Emmerich, Tiel is geschat. Afvaart: 18 km/u is een aanname. Geen Rheinfelden, geen vak boven Iffezheim, geen controle beneden Tiel. Hulpmiddel zonder garantie: ELWIS, vaarwegberichten en terminalinstructies gaan voor.
