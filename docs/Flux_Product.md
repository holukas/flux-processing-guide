---
title: "Flux product"
---

::: {.callout-note title="Summary"}
The flux product combines the fluxes from the [flux post-processing chain](Processing_Levels.md#chain) with the meteo data and, if relevant, the management data. Its timestamps are `TIMESTAMP_MIDDLE` in CET.
:::

- **Box:** 14 in the [processing chain](index.md).
- **Fluxes:** from the [flux post-processing chain](Processing_Levels.md#chain).
- **Meteo data:** from the [additional meteo for dataset](Meteo_For_Dataset.md).
- **Management data:** from the [management data](Management_Data.md), if relevant.
- **Timestamps:** `TIMESTAMP_MIDDLE`, CET. See [Conventions](Conventions.md).
- **Signs:** a positive flux goes up. NEE is negative for uptake, GPP and RECO are positive. See [signs](Conventions.md#signs).
- **QCF:** records with QCF `0` and `1` are kept, by day and by night. Records with QCF `2` are removed. See [day and night](QCF.md#day-and-night). A product with other settings states them.
- **FLUXNET and ICOS products:** the processing differs in some steps, see [differences to ONEFlux](Processing_Levels.md#oneflux).
- **NEE, GPP and RECO:** the USTAR scenario, the gap-filling method (default for NEE: XGBoost) and the partitioning variant are chosen per site. Each flux product states its choice. See [three USTAR scenarios](L3.3.md#three-ustar-scenarios), [L4.1](L4.1.md) and [L4.2](L4.2.md).
- **Units:** FLUXNET units, see [variable names](data/EddyPro_FLUXNET_Columns.qmd). N~2~O and CH~4~ fluxes are in nmol m⁻² s⁻¹, as in the EddyPro FLUXNET file. The EddyPro full_output file gives them in µmol m⁻² s⁻¹.
- **Self-heating correction:** each product states whether [L1.1](L1.md#l1.1) was applied, and for which years.
- **Versions:** each product lists the versions of EddyPro, [fluxrun](scripts/fluxrun.md) and [diive](scripts/diive.md) that produced it.
- **Meteo screening:** the flags and the test settings of the [meteo screening](Meteo_Screening.md) are archived with the product.
- **Licence and citation:** each product states its licence and how to cite it.

## Getting the data {#access}

- **Flux products of the group:** published in a data repository with a DOI. The repository page gives the licence and the citation.
- **FLUXNET and ICOS releases:** the official releases come from FLUXNET and ICOS. They are processed with ONEFlux, see [differences to ONEFlux](Processing_Levels.md#oneflux).

## Files {#files}

- **Formats:** Parquet for analysis and CSV for exchange. Both files hold the same data.
- **CSV:** one header row with the column names. Missing values are `-9999`. The units are in the documentation of the product.
- **Timestamp:** `TIMESTAMP_MIDDLE`, CET.
- **Column names:** the names of [diive](scripts/diive.md). Each name carries the levels that were applied. See [variable names](data/EddyPro_FLUXNET_Columns.qmd).

## Columns {#columns}

Examples for USTAR scenario `CUT_50`, XGBoost gap-filling and the partitioning variant `diive` (`DV`):

| Column | Content |
|---|---|
| `NEE_L3.1_L3.3_CUT_50_QCF` | measured NEE, filtered with the final [QCF](QCF.md) |
| `NEE_L3.1_L3.3_CUT_50_QCF0` | measured NEE, highest quality only (QCF `0`) |
| `NEE_L3.1_L3.3_CUT_50_QCF_gfXG` | gap-filled NEE |
| `FLAG_NEE_L3.1_L3.3_CUT_50_QCF_gfXG_ISFILLED` | `0` measured, other values gap-filled |
| `NEE_L3.1_L3.3_CUT_50_QCF_gfXG_JOINTUNC` | joint uncertainty of the gap-filled NEE, 1 sigma |
| `GPP_DT_DV_CUT_50`, `RECO_DT_DV_CUT_50` | GPP and RECO, daytime method |
| `GPP_NT_DV_CUT_50`, `RECO_NT_DV_CUT_50` | GPP and RECO, nighttime method |
| `LE_L3.1_L3.3_CUT_NONE_QCF_gfMDS`, `H_L3.1_L3.3_CUT_NONE_QCF_gfMDS` | gap-filled LE and H, without USTAR scenario |
| `FN2O_L3.1_L3.3_CUT_50_QCF_gfXG`, `FCH4_L3.1_L3.3_CUT_50_QCF_gfXG` | gap-filled N~2~O and CH~4~ fluxes, e.g. with XGBoost |

- **Other scenarios:** `CUT_16` and `CUT_84` in place of `CUT_50`. See [three USTAR scenarios](L3.3.md#three-ustar-scenarios).
- **Other methods:** e.g. `gfMDS` or `gfRF` in place of `gfXG`. See [L4.1](L4.1.md).
- **All columns:** see [variable names](data/EddyPro_FLUXNET_Columns.qmd).

## Series for each purpose {#purpose}

| Purpose | Series |
|---|---|
| Daily and annual sums, budgets | gap-filled, `CUT_50`, XGBoost (`..._QCF_gfXG`); uncertainty from `..._JOINTUNC` |
| Model calibration, analyses of drivers and response functions | measured, QCF `0` only (`..._QCF0`) [@foken2021] |
| Time series plots | gap-filled, with the `ISFILLED` flag to mark the gap-filled records |
| Comparison with FLUXNET and ICOS | MDS fill (`..._QCF_gfMDS`) |

- **LE and H:** the MDS fill (`gfMDS`) is the default. See [L4.1](L4.1.md).
- **Spread:** the scenarios `CUT_16` and `CUT_84` show the effect of the USTAR threshold. Another gap-filling method shows the effect of the method, which is not part of the joint uncertainty.

## Variables to include

Variables widely used in ecosystem research, if available. Units and meanings: [Variable names](data/EddyPro_FLUXNET_Columns.qmd).

- **Fluxes:** NEE, GPP, RECO, LE, H, and N~2~O and CH~4~ where measured, with flags that separate measured from gap-filled values.
- **Meteo:** `TA`, `SW_IN`, `SW_OUT`, `LW_IN`, `LW_OUT`, `PPFD_IN`, `RH`, `PA`, `P`, `SWC`, `TS`, `VPD`, with flags that separate measured from gap-filled values (`FLAG_<variable>_ISFILLED`).
- **Fill flags:** the `ISFILLED` flags of [diive](scripts/diive.md) are not the FLUXNET `_QC` flags. `0` is measured in both. For MDS, `ISFILLED` gives the method times 1000 plus the window in days. See [variable names](data/EddyPro_FLUXNET_Columns.qmd).
- **Energy balance closure:** `G` and `NETRAD`.

## Daily and annual sums {#sums}

- **Gap-filled values:** sums use the gap-filled 30-min fluxes, so that every record counts.
- **Timestamps:** with `TIMESTAMP_MIDDLE`, each record belongs to the day in which it lies. See [Conventions](Conventions.md#timestamps).
- **Conversion per 30-min record:**
  - CO~2~ (µmol m⁻² s⁻¹): × 1800 s × 12.011 × 10⁻⁶ gives g C m⁻².
  - CH~4~ (nmol m⁻² s⁻¹): × 1800 s × 12.011 × 10⁻⁹ gives g CH~4~-C m⁻².
  - N~2~O (nmol m⁻² s⁻¹): × 1800 s × 28.013 × 10⁻⁹ gives g N~2~O-N m⁻².
  - LE and H (W m⁻²): × 1800 s gives J m⁻².
- **Share of gap-filled records:** reported next to each sum, from the `ISFILLED` flags.
- **Uncertainty:** the random uncertainty adds in quadrature. The USTAR uncertainty is half the difference between the sums of `CUT_84` and `CUT_16`. See [uncertainty](L4.1.md#uncertainty).
- **No fixed threshold:** an annual sum is reported with its share of gap-filled records. A year with missing months is labelled as a partial year.

Example with assumed values:

- **One NEE record:** −5.0 µmol m⁻² s⁻¹ × 1800 s × 12.011 × 10⁻⁶ g µmol⁻¹ = −0.108 g C m⁻². The negative sign means uptake.
- **One LE record:** 100 W m⁻² × 1800 s / 2.45 × 10⁶ J kg⁻¹ = 0.073 kg m⁻², or 0.073 mm of ET. See [energy fluxes](Basics.md#energy).
- **A day:** the sum of the 48 records of the day. **A year:** the sum of 17520 records, or 17568 in a leap year.
- **Share of gap-filled records:** the number of records with an `ISFILLED` flag other than `0`, divided by the number of all records.

## Check before use {#checks}

- **Version:** the product version and the tool versions are noted. A cited budget names the product version.
- **Gap-filled share:** per period, and the longest gaps.
- **Spread:** the sums of `CUT_16` and `CUT_84`, and of two gap-filling methods.
- **Plots:** the time series and the mean daily cycles look plausible, e.g. NEE is positive at night.
- **Management:** mowing, grazing or fertilization in the period. NEE is not the full carbon balance, see [carbon fluxes](Basics.md#carbon).
- **Energy balance:** for LE and H, the energy balance gap, see [energy fluxes](Basics.md#energy).
- **Footprint:** if other fields are near the tower, the wind direction shows which field a flux comes from. See [footprint](Basics.md#footprint).

## Sharing with FLUXNET

The L1 fluxes and the meteo data are also shared with FLUXNET, which runs its own processing. See [Sharing with FLUXNET](Sharing_FLUXNET.md).
