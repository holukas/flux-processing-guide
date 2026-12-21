---
title: "Troubleshooting"
tbl-colwidths: [28, 32, 40]
---

::: {.callout-note title="Summary"}
This page lists known problems in the processing, sorted by step. Each row gives the symptom, a possible cause and the check or action. The linked pages give the details.
:::

## Raw data and logging {#raw}

| Symptom | Possible cause | Check or action |
|---|---|---|
| Analyzer values repeat for several records | the analyzer records arrived late, and [sonicread](scripts/sonicread.md) copied the previous record (status code `0040`) | normal for single records; after 5 copies in a row the analyzer data are missing (code `0200`). See [sonicread](scripts/sonicread.md) |
| A file starts at an odd time, e.g. 01:49 | logging restarted after a failure | normal; the file ends just before the next 6-hour block. See [sonicread](scripts/sonicread.md) |
| The newest raw file does not grow | the logging script stopped | the [regular checks](Raw_Data_Logging.md) of the data logger |
| A block of meteo values is shifted in time | logger clock error | a heatmap of the daily cycle shows the shift. See [corrections on the 30-min data](Meteo_For_Dataset.md#corrections-on-the-30-min-data) |

## Flux calculation (L0, L1) {#flux-calculation}

| Symptom | Possible cause | Check or action |
|---|---|---|
| Many time lags at the window limits | no clear covariance peak, or the window is too narrow | the lag histogram of the [L0 run](L0.md); a narrow window underestimates the fluxes |
| Lags pile up at a window start that is not in the settings, and no lag is below it | a window start of 0 in the `.metadata` file; EddyPro replaced it with an automatic value | `*_TLAG_MIN` in the `_fluxnet_` file. See [lag settings of 0](L0.md#lag-settings-of-0) |
| Two peaks in the lag histogram | the lag changed | split the data into periods with their own lag. See [L0](L0.md) |
| Lags drift over time (N~2~O, CH~4~) | very low fluxes, low signal-to-noise ratio | [dyco](https://github.com/holukas/dyco) detects and removes the lags in the raw data. See [L0](L0.md) |
| Only `.tmp` output files | the EddyPro run failed | the [fluxrun](scripts/fluxrun.md) log. See [checks after the L1 run](L1.md#checks-after-the-l1-run) |
| No spectral assessment file | the period was too short for enough (co)spectra; EddyPro used Moncrieff et al. instead | use the file of another period with the same setup. See [spectral corrections](L1.md#spectral-corrections) |
| SCF above about 2, e.g. 2.5 to 5 for N~2~O or CH~4~ | the spectral correction did not work, e.g. a faulty sonic, or periods with different instruments in one run | the ensemble (co)spectra; run the periods separately. See [checks after the L1 run](L1.md#checks-after-the-l1-run) |
| EddyPro ignores the meteo file | wrong format, e.g. after the file was opened in Excel | the [fluxrun](scripts/fluxrun.md) log shows `1 biomet record(s) imported.` once per half-hour. See [Meteo for EddyPro](Meteo_For_EddyPro.md) |
| Empty SSITC flags in the `_fluxnet_` file | EddyPro before v7.0.7 | use `qc_<flux>` from the `_full_output_` file. See [known issues](L1.md#known-issues) |
| Apparent CO~2~ uptake in winter (open-path IRGA) | self-heating of the sensor | the [L1.1 self-heating correction](L1.md#l1.1) |

## Quality control and post-processing (L2 to L4.2) {#post-processing}

| Symptom | Possible cause | Check or action |
|---|---|---|
| A flag removes 0 % of the records | the flag is empty, e.g. empty SSITC flags | the flag report of [diive](scripts/diive.md). See [QCF results](QCF.md#results) |
| One flag removes far more records than the others | a strict threshold or an instrument problem | the flag report; the test settings in [L2](L2.md) |
| Good fluxes become outliers in L3.2 | a spike in the storage term | the [storage term screening](L3.1.md#screening-the-storage-term) |
| CO~2~ uptake at night | noise, fog or rime on an open-path IRGA | the [nighttime tests](L3.2.md#negative-values-at-night) |
| Wet nights filled too low (open-path IRGA) | the IRGA cannot measure in rain and fog | the wet-night gap-filling. See [L4.1](L4.1.md) |
| Budgets differ between gap-filling methods | the gap-filling method | compare the methods; the difference is not in the joint uncertainty. See [uncertainty](L4.1.md#uncertainty) |

## Sharing {#sharing}

| Symptom | Possible cause | Check or action |
|---|---|---|
| Old FLUXNET values disappeared after an upload | `-9999` in a new upload overwrites the old values of that variable | a file can hold only the corrected variable. See [Sharing with FLUXNET](Sharing_FLUXNET.md) |
| The FLUXNET import stops early in an Excel file | an empty cell in the date column | fill empty cells with `-9999`. See [Sharing with FLUXNET](Sharing_FLUXNET.md) |
