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
- **QCF:** `2` by day and `2` by night, so records with QCF `0` and `1` are kept. See [day and night](QCF.md#day-and-night). A product with other values states them.
- **FLUXNET and ICOS products:** the processing differs in some steps, see [differences to ONEFlux](Processing_Levels.md#oneflux).
- **NEE, GPP and RECO:** the USTAR scenario, the gap-filling method and the partitioning variant are chosen per site. Each flux product states its choice. See [three USTAR scenarios](L3.3.md#three-ustar-scenarios), [L4.1](L4.1.md) and [L4.2](L4.2.md).

## Variables to include

Variables widely used in ecosystem research, if available. Units and meanings: [Variable names](data/EddyPro_FLUXNET_Columns.qmd).

- **Fluxes:** NEE, GPP, RECO, LE, H, with flags that separate measured from gap-filled values.
- **Meteo:** `TA`, `SW_IN`, `SW_OUT`, `LW_IN`, `LW_OUT`, `PPFD_IN`, `RH`, `PA`, `P`, `SWC`, `TS`, `VPD`.
- **Energy balance closure:** `G` and `NETRAD`.

## Sharing with FLUXNET

The L1 fluxes and the meteo data are also shared with FLUXNET, which runs its own processing. See [Sharing with FLUXNET](Sharing_FLUXNET.md).

*To be written.*
