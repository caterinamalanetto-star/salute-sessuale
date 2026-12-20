# Salute sessuale – dataviz Radar QN

Pagine pubblicate su GitHub Pages. Ogni grafico legge il proprio CSV in `data/`: per aggiornarlo basta cambiare il CSV.

- **Regno Unito, da quattro a due rapporti al mese** (Natsal-4: frequenza dei rapporti e 16-24enni senza rapporti): https://caterinamalanetto-star.github.io/salute-sessuale/regno-unito/
- **Italia, le donne cambiano più degli uomini** (Censis 2000 e 2025: partner, primo rapporto, rapporti a tre): https://caterinamalanetto-star.github.io/salute-sessuale/italia-2000-2025/
- **Cento persone, quanti partner nella vita** (Pallini animati: numero di partner nel 2000 e nel 2025): https://caterinamalanetto-star.github.io/salute-sessuale/partner/
- **Quindicenni, i maschi con rapporti completi scendono sotto il 22%** (Hbsc 2010-2022): https://caterinamalanetto-star.github.io/salute-sessuale/adolescenti/
- **Adolescenti, i rapporti completi cambiano da regione a regione** (Mappa Hbsc 2022 per regione): https://caterinamalanetto-star.github.io/salute-sessuale/mappa-regioni/
- **Pornografia e social, gli uomini sono avanti in tutti e due** (Censis 2025 e Natsal-4): https://caterinamalanetto-star.github.io/salute-sessuale/uomini-donne/

## Dati e fonti

- `data/natsal-*.csv`: Natsal-4, The Lancet, 5 dicembre 2026 (tendenze 16-44 anni; 16-24enni che non hanno mai avuto rapporti, 2010 e 2022-24; porno nell'ultimo anno, 16-59 anni).
- `data/censis-*.csv`, `data/porno-social.csv`: Censis, «Il piacere degli italiani», marzo 2026 (indagini 2000 e 2025). «Non ricorda» è calcolata per differenza dal totale. Metodo 2025: scheda AGCOM di Demetra opinioni.net (CAWI, campione per quote non probabilistico, 19-25 giugno 2025, 1.021 interviste). Metodo 2000 non pubblico.
- `data/hbsc-*.csv`: Istituto superiore di sanità, sorveglianza Hbsc-Italia 2022 (presentazione dell'8 febbraio 2023 per la serie 2010-2022 dei 15enni; rapporto «benessere e salute sessuale» per i dati regionali). Per le ragazze di 17 anni il testo del rapporto dà 43,6% e la tabella regionale 46,6%: nel dato nazionale si usa il testo.
- `data/regioni.geojson`: confini Istat semplificati (openpolis/geojson-italy), con Bolzano e Trento separate come nella tabella Hbsc.

## Snippet per il CMS

Vedi `index.html`: per ogni dataviz c'è l'iframe con lo script inline.
