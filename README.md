# Aflaaddiepgang Rijn en Waal

Rekenpagina voor de maximale aflaaddiepgang, op basis van waterstand en voorspelling bij passage.

## Hoe het werkt
- `index.html` is de pagina. Actuele standen haalt de telefoon zelf op bij PEGELONLINE (WSV).
- `haal-voorspelling.mjs` haalt elk uur de voorspelling op (Hochwasservorhersagezentrale Rheinland-Pfalz) en zet die in `voorspelling.json`. Dat gebeurt automatisch via `.github/workflows/voorspelling.yml`.

## Handleiding
- Kies van, naar en vertrektijd. **Voorzichtig** rekent met de ondergrens van de voorspelling, **Verwacht** met het midden.
- Vul Fehltiefen zelf in (ELWIS, vaarwegberichten). Ze blijven alleen op je eigen toestel staan.
- Klopt je positie onderweg niet, pas dan de snelheidscorrectie aan of kies als vertrekpunt waar je nu bent.

## Zelf aanpassen (in `index.html`)
- `PEG`: streefdiepte, OLR en riviervak per pegel
- `HAV`: vuistregels per haven
- `POS`: posities en snelheden

## Werkt de voorspelling niet?
Open het tabblad **Actions**, kies **Voorspelling ophalen** en klik **Run workflow**. Een rood kruis toont waar het misgaat.

## Grenzen
Waal: afgeleid van Emmerich, Tiel is geschat. Afvaart: 18 km/u is een aanname. Geen Rheinfelden, geen vak boven Iffezheim, geen controle beneden Tiel. Hulpmiddel zonder garantie: ELWIS, vaarwegberichten en terminalinstructies gaan voor.
