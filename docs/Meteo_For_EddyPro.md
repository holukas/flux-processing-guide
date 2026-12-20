---
title: "Meteo for EddyPro"
---

::: {.callout-note title="Summary"}
A [diive](scripts/diive.md) notebook writes 6 screened meteo variables (`SW_IN`, `LW_IN`, `PPFD`, `RH`, `TA`, `PA`) to a CSV file for the [L1 final flux run](L1.md). EddyPro calls these variables biomet data. EddyPro uses them to improve the flux calculation and the corrections.
:::

- **Box:** 17 in the [processing chain](index.md).
- **Notebook:** `FormatMeteoForEddyProFluxProcessing.ipynb`.
- **Input:** screened meteo data from the processed bucket, 30 min.
- **Variables:** `SW_IN`, `LW_IN`, `PPFD`, `RH`, `TA`, `PA`. See [the 6 variables](#variables).
- **Runs on:** a local installation, on demand. The notebook needs the `configs` and `configs_secret` folders.
- **Next step:** [L1 final flux run](L1.md).

## Biomet data: the 6 variables {#variables}

The L1 final flux run of [fluxrun](scripts/fluxrun.md) gives EddyPro the 6 meteo variables as input.

| Variable | Name in EddyPro | Units EddyPro accepts |
|---|---|---|
| Global radiation (`SW_IN`) | `Rg` | W m⁻², J s⁻¹ m⁻² |
| Long-wave incoming radiation (`LW_IN`) | `Lwin` | W m⁻², J s⁻¹ m⁻² |
| Photosynthetic photon flux density (`PPFD` or `PAR`) | `PPFD` | µmol m⁻² s⁻¹, µE m⁻² s⁻¹ |
| Relative humidity (`RH`) | `RH` | % |
| Air temperature (`TA`) | `Ta` | K, C, cC, F, cF, cK |
| Atmospheric pressure (`PA`) | `Pa` | Pa, hPa, kPa, PSI, Torr, mmHg, Atm, Bar |

## Use in EddyPro {#uses}

- **`SW_IN` and `LW_IN`:** used in the "multiple regression" version of the off-season uptake correction [@burba2008].
- **`PPFD`:** day and night radiation load on the instrument surface. The off-season uptake correction uses `PPFD` to select its coefficients and to model the instrument surface temperature.
- **`RH`, `TA` and `PA`:** replace the mean values that EddyPro otherwise estimates from the eddy covariance data or from the site characteristics.
- **`TA`:** also used, for example, in the WPL correction for open-path IRGAs, e.g. the LI-7500.
- **In the L1 run:** the off-season uptake correction is not used. See [L1.1](L1.md#l1.1). From the uses above, `SW_IN`, `LW_IN` and `PPFD` then have no effect on the fluxes.

Source: EddyPro v7.0 manual.

## Corrections first

Before the 6 variables go to EddyPro, they need the same corrections on the 30-min data as the [additional meteo for dataset](Meteo_For_Dataset.md#corrections-on-the-30-min-data). Examples are the corrections for logger clock errors or sensor changes.

## The meteo file

The meteo file is a CSV file with two header rows: variable names and units. Example:

```
date,time,Lwin_1_1_1,PPFD_1_1_1,RH_1_1_1,Rg_1_1_1,Ta_1_1_1,Pa_1_1_1
yyyy-mm-dd,HH:MM,W+1m-2,umol+1m-2s-1,%,W+1m-2,C,kPa
2020-01-01,00:30,309.09,0,100,0,-0.10,98.64
```

- **Quality-controlled:** all 6 variables come from the [meteo screening](Meteo_Screening.md).
- **All 6 columns:** a column stays in the file even if the variable is missing completely. The column is then filled with `-9999`.
- **Missing values:** `-9999` (or `-9999.0`).
- **Timestamp:** date and time without seconds.
- **Units:** checked, especially for `PA` (Pa, hPa or kPa). See [the 6 variables](#variables) for the units EddyPro accepts.
- **Names:** EddyPro names, e.g. `Rg` for `SW_IN`, because the EddyPro interface only offers global radiation.
- **Text editor:** the file is checked in a text editor. Excel can change the format when it opens the file.
- **Extending a file:** a file from previous years can be extended with the new data.

## Import check in EddyPro

- If the format is wrong, EddyPro does not stop. EddyPro ignores the file and uses its own estimates instead, without a clear warning.
- The [fluxrun](scripts/fluxrun.md) log shows the line `1 biomet record(s) imported.` once per half-hour.

## Notes

- **Gaps:** the [meteo screening](Meteo_Screening.md) does not fill gaps, so the file can have gaps. Gap-filled variables, e.g. `SW_IN`, `TA` and `PPFD`, give EddyPro a complete meteo input.
- **Missing variables:** if a variable has no data, e.g. `RH`, EddyPro estimates the variable from the eddy covariance data or the site characteristics. See [use in EddyPro](#uses).
- **Missing PA:** if `PA` is set to `-9999`, EddyPro calculates a constant pressure from the site altitude. Pressure measured in the IRGA box is an alternative that varies over the year. In one test, the two options gave small differences in the cumulative CO~2~ and H~2~O fluxes.
- **Meteo in the EddyPro output:** EddyPro writes the meteo variables only for records with flux results. Meteo data for sharing, e.g. with FLUXNET, are not taken from the EddyPro output.
