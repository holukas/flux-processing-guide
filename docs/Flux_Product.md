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
- **Units:** FLUXNET units, see [variable names](data/EddyPro_FLUXNET_Columns.qmd). N2O and CH4 fluxes are in nmol m-2 s-1, as in the EddyPro FLUXNET file. The EddyPro full_output file gives them in µmol m-2 s-1.
- **Self-heating correction:** each product states whether [L1.1](L1.md#l1.1) was applied, and for which years.
- **Versions:** each product lists the versions of EddyPro, [fluxrun](scripts/fluxrun.md) and [diive](scripts/diive.md) that produced it.
- **Meteo screening:** the flags and the test settings of the [meteo screening](Meteo_Screening.md) are archived with the product.
- **Licence and citation:** each product states its licence and how to cite it.

## Variables to include

Variables widely used in ecosystem research, if available. Units and meanings: [Variable names](data/EddyPro_FLUXNET_Columns.qmd).

- **Fluxes:** NEE, GPP, RECO, LE, H, and N2O and CH4 where measured, with flags that separate measured from gap-filled values.
- **Meteo:** `TA`, `SW_IN`, `SW_OUT`, `LW_IN`, `LW_OUT`, `PPFD_IN`, `RH`, `PA`, `P`, `SWC`, `TS`, `VPD`, with flags that separate measured from gap-filled values (`FLAG_<variable>_ISFILLED`).
- **Fill flags:** the `ISFILLED` flags of [diive](scripts/diive.md) are not the FLUXNET `_QC` flags. `0` is measured in both. For MDS, `ISFILLED` gives the method times 1000 plus the window in days. See [variable names](data/EddyPro_FLUXNET_Columns.qmd).
- **Energy balance closure:** `G` and `NETRAD`.

## Daily and annual sums {#sums}

- **Gap-filled values:** sums use the gap-filled 30-min fluxes, so that every record counts.
- **Timestamps:** with `TIMESTAMP_MIDDLE`, each record belongs to the day in which it lies. See [Conventions](Conventions.md#timestamps).
- **Conversion per 30-min record:**
  - CO2 (µmol m-2 s-1): × 1800 s × 12.011 × 10⁻⁶ gives g C m-2.
  - CH4 (nmol m-2 s-1): × 1800 s × 12.011 × 10⁻⁹ gives g CH4-C m-2.
  - N2O (nmol m-2 s-1): × 1800 s × 28.013 × 10⁻⁹ gives g N2O-N m-2.
  - LE and H (W m-2): × 1800 s gives J m-2.
- **Share of gap-filled records:** reported next to each sum, from the `ISFILLED` flags.
- **Uncertainty:** the random uncertainty adds in quadrature. The USTAR uncertainty is half the difference between the sums of `CUT_84` and `CUT_16`. See [uncertainty](L4.1.md#uncertainty).

## Sharing with FLUXNET

The L1 fluxes and the meteo data are also shared with FLUXNET, which runs its own processing. See [Sharing with FLUXNET](Sharing_FLUXNET.md).
