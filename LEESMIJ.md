# LuxImprove Lichtscan, versie 1.0

Web-app voor Android om op locatie lichtmetingen, foto's en opmerkingen vast te leggen op een kaart of bouwtekening.

## Wat de app doet

1. Scans maken met meerdere lagen: terrein (luchtfoto en kadastrale kaart van PDOK) en etages (bouwtekening als foto of PDF).
2. Locaties plaatsen op de huidige GPS positie (met nauwkeurigheid) of met een vizier op de kaart.
3. Per locatie: foto's (aanzicht, detail, lichtmeter, extra), schetsen op foto's, een opmerking en een lichtmeting (lux, oriëntatie, kompasrichting, meethoogte).
4. Elke locatie krijgt een nummer. De nummering loopt door over alle lagen.
5. Iconen op de kaart: camera (foto), tekstballon (opmerking), geel label (lux-waarde). Geen rood.
6. Alles wordt automatisch op de telefoon bewaard en werkt offline. Kaart en luchtfoto worden bij het starten offline opgeslagen (ongeveer 400 x 400 meter).
7. Afronden: PDF rapport, Excel lijst en losse foto's delen naar de WorkDrive app, of downloaden als ZIP.

## Hosting

De app moet op een HTTPS adres staan (bijvoorbeeld GitHub Pages, Netlify of een eigen webserver). Upload de hele map ongewijzigd. Open het adres in Chrome op de telefoon en kies "Toevoegen aan startscherm".

## Updates

Pas de bestanden aan en upload opnieuw. Verhoog bij elke update het versienummer in `sw.js` (`lichtscan-app-v1` wordt `v2`) zodat telefoons de nieuwe versie ophalen.

## Privacy (AVG)

Foto's en GPS posities kunnen persoonsgegevens bevatten (woningen, personen, kentekens). De gegevens blijven op de telefoon tot je ze deelt. Verwijder de scan van de telefoon zodra hij in WorkDrive staat (knop onder Afronden).

## Gemaakte keuzes

1. Web-app in plaats van een APK, zodat updates vanzelf gaan.
2. Delen naar WorkDrive via de deelknop, dus geen API koppeling met Zoho.
3. Lux-waarde zowel als foto van de meter als ingetypt getal.
4. Meethoogte uit een lijst (maaiveld, 0,85 m, 1,0 m, 1,5 m, anders). GPS kan hoogte niet nauwkeurig genoeg meten.
5. Oriëntaties: horizontaal omhoog, verticaal plus richting, horizontaal omlaag, frontaal vanuit gevel.
