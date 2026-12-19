# Changelog

Changes to the Flux Processing Guide, newest first. Every push to `main` publishes the site.

## 2026-12-19

- **rECord:** new section "Differences to sonicread". The Operation section is checked against rECord 0.4.16: time of a row from the file name, record check, alignment of the analyzer records, status values and the once-per-second summary for display programs.
- **References:** one shared file `docs/references.bib` and the style `docs/references.csl`. A reference appears as a superscript number, a second citation of the same paper reuses its number, and each page lists its references with DOI links under "References". L0 and sonicread use it; the other pages still cite inline.
- **sonicread:** new section "Operation" from the manual of version 9.04 (configuration, merge of the analyzer records, status codes, new files, settings, monitoring). Eugster & Plüss (2010) is listed under References at the end of the page.
- **L0:** example of the N2O lag of an LGR analyzer at CH-OE2, with two plots (`docs/images/`): episodic bursts give a clear lag, the 0.05-s histogram gives the constant lag, and the method of Vitale et al. (2024) is in test as a dynamic alternative. The reference is listed at the end of the page; the section title "References" is set for the whole site.
- **bico:** how bico converts the raw integers to physical units, with a link to the data-block specs in the bico repository.
- **sonicread:** the manuals of sonicread and of the QCL and LGR acquisition programs, copied from swissfluxnet.ethz.ch to `docs/scripts/manuals/`.

## 2026-12-16

- **QCF, corrected against the diive code:** one to three soft flags give QCF `1`, four or more give QCF `2` (the page said two and three). Hard and soft now name the flag value (`2` and `1`), not the test. The day and night rule is now the two settings `daytime_accept_qcf_below` and `nighttime_accept_qcf_below`, with the values that the diive notebook and functions use, instead of a fixed rule for NEE. A setting of `1` changes QCF `1` to `2`. L4.1 links to these settings.
- **Language:** all pages except `data/Raw_Data_EC.md` were edited sentence by sentence to Simplified Technical English: shorter sentences, one term per meaning, no perfect tenses, nouns instead of unclear "it" and "they". Facts, headings and links are unchanged.
- **Variable names, FLUXNET and ICOS:** the source ONEFlux is now called FLUXNET (the data product), and a row shows the source ICOS too where ICOS products use the same name (checked with the `BIFVARINFO_HH` files of CH-Dav and CH-Lae, v1.3). A row can now have several sources. The CSV is renamed to `fluxnet_product_hh_columns.csv`.
- **Variable names, diive:** the L3.1 to L3.3 names are given for all fluxes (`<FLUX>`), not only NEE: diive writes them also for e.g. CH4 and N2O (`FCH4_L3.1_L3.2_QCF`). Only FC is renamed to NEE.
- **Variable names, EddyPro full_output:** a sixth source with the 146 columns of the `_full_output_` file. Each meaning names the matching column of the FLUXNET file and its unit where it differs (e.g. `ch4_flux` in µmol, `FCH4` in nmol). The EddyPro section compares the two files.
- **Variable names, units:** one style in all sources: the gas in the unit (`µmol CO2 m-2 s-1`, `nmol N2O m-2 s-1`), `dimensionless`, `code` and `count` instead of `unitless`, `adimensional`, `nondimensional` and `-`; °C, ° and d.
- **Variable names, search:** a part of a name finds its rows (`CUT_50`, `U50`, `gfXG`), and name parts in the search such as `CUT` are explained above the table, from the Name parts table.
- **Variable names, fixes:** VM97 test codes are described as `8` and one digit per test; the diive `<FLUX>` rows have all flux quantities instead of CO2 only; `FLAG_L3.3_<S>_NEE_L3.1_QCF` says that it is built at L3.4.
- **Variable names, quality columns:** three kinds in all five sources: Quality test (one test), Quality flag (combined from several tests; now also `*_SSITC_TEST` of EddyPro and FLUXNET) and Gap-fill flag (ONEFlux `_QC`, REddyProc `_fqc` and `_fall_qc`, diive `_ISFILLED`). The FLUXNET `*_SSITC_TEST` rows give the codes 0, 1, 2. REddyProc `Ustar_<S>_fqc` is a quality test, and `FP_qc` and `FP_errorcode` belong to the partitioning parameters.
- **Variable names, after a test with three users:** the search is kept in links (`search=`; Quarto's site search takes `q`); real names find their row with placeholders (`NEE_U50_f` finds `NEE_<S>_f`, `RECO_DT_CUT_50` finds `RECO_DT_CUT_XX`, `SWC_1_1_1` finds `SWC`) and say what they matched; the best matches come first; case, spaces, hyphens and underscores do not count, `umol` finds `µmol`, and soil moisture and rain find SWC and P; a Name parts box above the table explains the name parts and links to Abbreviations, which gets ERA and JSB.
- **Variable names:** the table section is now Lookup table; the table header Column is Name, and the count says names.
- **Variable names:** a × button in the search field clears it; Escape does the same.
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
