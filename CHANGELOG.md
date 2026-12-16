# Changelog

Changes to the Flux Processing Guide, newest first. Every push to `main` publishes the site.

## 2026-12-16

- **Variable names:** the Col. column is removed from the table (the CSV keeps it for the internal check). The Kind list shows only kinds of the selected source and quantity, with counts, and drops a kind that no longer fits; an empty table names the filters set and offers a reset.
- **Abbreviations:** 15 general terms of variable names (AVG, BC, DIF, DT, FP, IN, IU, MAX, MEAS, MIN, NT, OUT, REF, RF, SIGMA); terms with more than one meaning give each meaning with its context.
- **FLUXNET codes and diive in the table:** the page is now Variable names: FLUXNET, EddyPro, ONEFlux, REddyProc, diive. New CSVs `fluxnet_codes_columns.csv` (116 EFDC codes plus NEE, GPP, RECO, VPD) and `diive_columns.csv` (69 rows, from a run of the diive v0.93.0 chain). New quantities Vegetation and Other gases; notes and sources for both.
- **Output columns of three sources:** the page EddyPro FLUXNET output: columns is now Output columns: EddyPro, ONEFlux, REddyProc. New CSVs `oneflux_fullset_hh_columns.csv` (153 half-hourly FULLSET variables from the ONEFlux 1.3.7 definitions) and `reddyproc_columns.csv` (102 rows from the REddyProc 1.3.4 code, checked against a run of its example). Source filter, Source column, sorted by column name at the start, new quantity Soil, notes and credits per source, ONEFlux license next to its CSV. Links from L1, Sharing with FLUXNET and the chain page.
- **Internal metadata:** `CLAUDE.md` describes which facts belong in the guide and which stay in the group's internal metadata repository, and that the internal repository reads `docs/data/eddypro_fluxnet_columns.csv`.
- **Changelog:** this file.

## 2026-12-15

- **New page: EddyPro FLUXNET output: columns** (Reference). The 540 columns of the EddyPro 7.0.9 `_fluxnet_` file with meaning, unit, quantity and kind, in `docs/data/eddypro_fluxnet_columns.csv`. Full-width page with its own table: quantity filter, kind and text filter, sorting, copy, CSV export, filters in the link, cards on phones. Sections on units, codes, correction stages and the columns of a project. Linked from L1 and Sharing with FLUXNET.
- **Post-processing levels** (diive v0.93.0 and later):
  - L3.1: screening of the one-point storage term.
  - L3.2: Hampel filters on double differences and per time of day, tests for negative nighttime values.
  - L3.3: filtering by day and by night, detection as ONEFlux or REddyProc, CUT, VUT and REF scenarios.
  - L4.1: MDS variants, machine learning setup, training data quality, nighttime uptake, uncertainty.
  - L4.2: nighttime and daytime methods, diive variants.
  - Flux post-processing chain: tools (diive, REddyProc, ONEFlux).
- **Sharing with FLUXNET:** EFDC file format, variable names and renaming before the upload, essential variables, N2O and CH4 variables, upload service, overwriting by resubmission, BADM rules.
- **Meteo upload and conventions:** clear errors are corrected on upload, others in the screening; a replaced sensor keeps its replicate number; FLUXNET level numbers differ from Swiss FluxNet heights.
- **Sources:** each new section ends with a Source line.
- **Corrections:** sonicread in use since 2004 (was 2005); rECord first used at CH-FRU in 2023.
- **Abbreviations:** VUT, SHAP.

## 2026-12-09

- Removed the server name from the processing chart.

## 2026-12-08

- Removed the links to the dataflow repository, which is now private.

## 2026-10-18

- The `.claude` folder is kept outside the repository.

## 2026-09-29

- Text rules: topic labels and headings, no "you", plain and neutral sentences, every script name linked to its page.
- A summary box on every page; intros that repeat it removed.
- Raw data logging page reworked: sonicread and rECord compared.
- Scripts overview page.
- OPENLAG run explained; actual use of the management data described; where each script runs.
- Logo and favicon.

## 2026-09-28

- Processing chain chart: notebooks and meteo branches, time resolution, lag window and meteo input, links from each box to its page.
- Pages for each step: raw data logging and conversion, L0 and L1 runs with the EddyPro settings, meteo logging, upload and screening, meteo for EddyPro and for the dataset, management data, the levels L2 to L4.2, QCF, flux product.
- Reference pages: conventions, sharing with FLUXNET, raw and processed data, raw eddy covariance data of sonicread and rECord, abbreviations.
- Script pages: sonicread, rECord, bico, fluxrun, dataflow, diive.
- Sidebar grouped by the lanes of the chart; the chart overview is the home page.
- Publishing with GitHub Actions on every push to `main`.

## 2026-09-27

- Quarto project, processing chain chart and first version of the website.
