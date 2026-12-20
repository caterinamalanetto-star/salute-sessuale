# Salute sessuale – dataviz Radar QN

Pagine pubblicate su GitHub Pages. Ogni grafico legge il proprio CSV in `data/`: per aggiornarlo basta cambiare il CSV.

- **Regno Unito, da quattro a due rapporti al mese** (calendario animato e cento giovani che si svuotano): https://caterinamalanetto-star.github.io/salute-sessuale/regno-unito/
- **Italia, sei su dieci lo fanno almeno una volta a settimana** (scala di frequenza con settimana animata): https://caterinamalanetto-star.github.io/salute-sessuale/frequenza-italia/
- **Partner nella vita, le donne con sei o più passano dall'8,4% al 21,8%** (pallini che cambiano colonna tra 2000 e 2025): https://caterinamalanetto-star.github.io/salute-sessuale/partner/
- **Italia, le donne cambiano più degli uomini** (confronto Censis 2000-2025, pallini che scorrono): https://caterinamalanetto-star.github.io/salute-sessuale/italia-2000-2025/
- **Pornografia e social, gli uomini sono avanti in tutti e due** (Censis 2025 e Natsal-4): https://caterinamalanetto-star.github.io/salute-sessuale/uomini-donne/
- **Quindicenni, i maschi con rapporti completi scendono sotto il 22%** (Hbsc 2010-2022, linea che si disegna): https://caterinamalanetto-star.github.io/salute-sessuale/adolescenti/
- **Adolescenti, i rapporti completi cambiano da regione a regione** (mappa Hbsc 2022 per regione): https://caterinamalanetto-star.github.io/salute-sessuale/mappa-regioni/
- **Indovina come sono cambiati gli italiani** (quiz con cursore e illustrazioni animate): https://caterinamalanetto-star.github.io/salute-sessuale/indovina/

## Dati e fonti

- `data/natsal-*.csv`: Natsal-4, The Lancet, 5 dicembre 2026 (tendenze 16-44 anni; 16-24enni che non hanno mai avuto rapporti, 2010 e 2022-24; porno nell'ultimo anno, 16-59 anni).
- `data/censis-*.csv` (incluso `censis-frequenza-2025.csv`: scala di autodefinizione della frequenza, domanda posta a chi ha avuto rapporti), `data/porno-social.csv`: Censis, «Il piacere degli italiani», marzo 2026 (indagini 2000 e 2025). «Non ricorda» è calcolata per differenza dal totale. Metodo 2025: scheda AGCOM di Demetra opinioni.net (CAWI, campione per quote non probabilistico, 19-25 giugno 2025, 1.021 interviste). Metodo 2000 non pubblico.
- `data/hbsc-*.csv`: Istituto superiore di sanità, sorveglianza Hbsc-Italia 2022 (presentazione dell'8 febbraio 2023 per la serie 2010-2022 dei 15enni; rapporto «benessere e salute sessuale» per i dati regionali). Per le ragazze di 17 anni il testo del rapporto dà 43,6% e la tabella regionale 46,6%: nel dato nazionale si usa il testo.
- `data/regioni.geojson`: confini Istat semplificati (openpolis/geojson-italy), con Bolzano e Trento separate come nella tabella Hbsc.

## Snippet per il CMS

Vedi `index.html`: per ogni dataviz c'è l'iframe con lo script inline.
