---
title: "Processing levels"
# The page was Flux_Post_Processing_Chain.html until December 2026; keep old links working.
aliases:
  - Flux_Post_Processing_Chain.html
---

::: {.callout-note title="Summary"}
The fluxes pass through processing levels, from L0 to L4.2. [fluxrun](scripts/fluxrun.md) runs EddyPro for L0 and L1. [diive](scripts/diive.md) processes the L1 fluxes from L2 to L4.2 in the [flux post-processing chain](#chain). L3.4 gives the quality-checked measured fluxes. From L4.1 on, the fluxes also contain modeled values.
:::

## Levels {#levels}

The level names L0 to L4.2 mark the processing steps of the fluxes. A higher number means more processing. A number after the point marks a step within a level, for example L3.1 to L3.4.

| Level | Step |
|---|---|
| [L0](L0.md) | Preliminary fluxes, used for checks and to refine the settings for L1 |
| [L1](L1.md) | Final fluxes, EddyPro output at 30 min |
| [L1.1](L1.md#l1.1) | Self-heating correction of the CO~2~ fluxes of an open-path IRGA, where needed |
| [L2](L2.md) | Quality flag expansion |
| [L3.1](L3.1.md) | Storage correction |
| [L3.2](L3.2.md) | Outlier flagging |
| [L3.3](L3.3.md) | USTAR threshold detection, on nighttime NEE that passed the checks so far |
| [L3.4](QCF.md#l3.4) | Overall quality flag QCF |
| [L4.1](L4.1.md) | Gap-filling |
| [L4.2](L4.2.md) | Partitioning of NEE; of ET optional, not by default |

- **L0 and L1:** [fluxrun](scripts/fluxrun.md) runs EddyPro on the raw data. L1 uses the same raw data as L0, with the settings refined from L0.
- **L2 to L4.2:** the [diive](scripts/diive.md) [flux post-processing chain](#chain) processes the L1 fluxes.
- **L3.4, quality-checked fluxes:** L3.4 is the last level with only measured fluxes. Each flux has its overall quality flag [QCF](QCF.md) and a filtered version without the rejected records. See [QCF results](QCF.md#results).
- **From L4.1 on, modeled values:** L4.1 fills the gaps in the filtered fluxes with modeled values. L4.2 partitions NEE.
- **FLUXNET levels:** FLUXNET uses different level numbers. FLUXNET Level-2 is the L1 of this guide. See [sharing with FLUXNET](Sharing_FLUXNET.md).

## Flux post-processing chain {#chain}

[diive](scripts/diive.md) processes the L1 fluxes from L2 to L4.2 with the notebook `FluxPostProcessingChain.ipynb`. Two other tools are alternatives:

- **[REddyProc](https://github.com/EarthyScience/REddyProc):** USTAR detection, MDS gap-filling and partitioning, for L3.3 to L4.2.
- **[ONEFlux](https://github.com/fluxnet/ONEFlux):** the post-processing pipeline of FLUXNET and ICOS.

See [tools](#tools).

- **Box:** 13 in the [processing chain](index.md).
- **Input:** the EddyPro output of the [L1 final flux run](L1.md). For an open-path IRGA, the CO~2~ fluxes after the [L1.1 self-heating correction](L1.md#l1.1), where needed.
- **Drivers:** screened meteo data from the [additional meteo for dataset](Meteo_For_Dataset.md), at L3.3, L4.1 and L4.2.
- **Management data:** from the [management data](Management_Data.md). The management data were used at L4.1 in the past. At L3.2, they are so far only used as a reference.
- **Runs on:** a local installation, on demand.
- **Next step:** [flux product](Flux_Product.md).

### Levels and flags

- **Guidelines:** the chain follows community guidelines [@aubinet2012; @sabbatini2018].
- **Flags, not deletions:** L2, L3.2 and L3.3 only create flags. No data are removed there.
- **Temporary QCF:** after L2, the L2 flags remove rejected records before the outlier tests in L3.2.
- **Final QCF:** L3.4 combines all flags. Gap-filling and partitioning use the filtered fluxes.
- **Three USTAR scenarios** give three versions of NEE, N~2~O and CH~4~. See [L3.3](L3.3.md).
- **Uncertainty:** random, USTAR and joint uncertainty of the gap-filled fluxes. See [uncertainty](L4.1.md#uncertainty).

### Tools

- **[diive](scripts/diive.md):** the notebook `FluxPostProcessingChain.ipynb` runs all levels, from L2 to L4.2. From v0.93.0 on, the notebook also detects the USTAR thresholds. Earlier versions apply given thresholds.
- **Branching:** each level returns a new state, so a level can run several times from the same input, e.g. three gap-filling methods from the same L3.3 state.
- **ONEFlux and REddyProc:** [diive](scripts/diive.md) can reproduce ONEFlux and REddyProc for the USTAR detection, the MDS gap-filling and the partitioning. The reproduced results are used for comparisons with FLUXNET and ICOS products.
- **REddyProc** [@wutzler2018]: an R package for the USTAR detection, MDS gap-filling and partitioning. Earlier datasets used it for L3.3 to L4.2. The REddyProc output columns are listed in [Output columns](data/EddyPro_FLUXNET_Columns.qmd#reddyproc).
- **ONEFlux** [@pastorello2020]: the pipeline FLUXNET and ICOS use for their post-processing. See [Sharing with FLUXNET](Sharing_FLUXNET.md).

Sources: [diive notebook `FluxPostProcessingChain.ipynb`](https://github.com/holukas/diive/blob/indev/notebooks/FluxPostProcessingChain.ipynb); [diive flux post-processing methods](https://github.com/holukas/diive/blob/indev/docs/flux_postprocessing.md); Wutzler et al. [@wutzler2018]; Pastorello et al. [@pastorello2020]

### Differences to ONEFlux {#oneflux}

The diive chain follows ONEFlux in many steps, but it differs in others. FLUXNET and ICOS products come from ONEFlux. The table compares the diive notebook with ONEFlux.

| Topic | diive | ONEFlux |
|---|---|---|
| Storage term ([L3.1](L3.1.md)) | added to NEE, LE, H, N~2~O and CH~4~ | added to NEE only |
| USTAR scenarios ([L3.3](L3.3.md)) | three thresholds: `CUT_16`, `CUT_50`, `CUT_84` | 40 thresholds; `REF`, `USTAR50` and the 16th and 84th percentiles of the 40 NEE versions; CUT and VUT |
| After low turbulence | the first record above the threshold is kept | this record is flagged |
| MDS gap-filling ([L4.1](L4.1.md)) | symmetric mean by day [@vekuri2023]; long gaps stay filled; `VPD` in kPa | mean; long gaps stay missing; `VPD` in hPa |
| Gap-filling methods | MDS, random forest and XGBoost side by side; partitioning and uncertainty from XGBoost | MDS only |
| Meteo drivers | gap-filled with XGBoost ([additional meteo for dataset](Meteo_For_Dataset.md)) | MDS or downscaled ERA data |
| Partitioning ([L4.2](L4.2.md)) | variant `diive`: ONEFlux with one fix | ONEFlux, on MDS-filled NEE |
| Night | mostly `SW_IN_POT` below 20 W m⁻², see [day and night](Conventions.md#day-and-night) | from `SW_IN_POT`; nighttime partitioning: `SW_IN` below 10 W m⁻² |
| Timestamps | `TIMESTAMP_MIDDLE`, CET | `TIMESTAMP_START` and `TIMESTAMP_END`, local standard time |
| Flags | QCF `0`, `1`, `2` for measured records; `ISFILLED` for gap-filled records | `_QC`: `0` measured, `1` to `3` quality of the gap-filling |
| Random uncertainty | methods 1 to 4; lower limit 2 flux units | methods 1 and 2; lower limit 10 W m⁻² for LE and H |
| Joint uncertainty | from `CUT_16` and `CUT_84` | from the 16th and 84th percentiles of the 40 NEE versions |
| Energy balance closure | no corrected LE and H | `LE_CORR` and `H_CORR` |
| Aggregation | 30 min only | daily, weekly, monthly and yearly products |

Sources: diive code and notebook `FluxPostProcessingChain.ipynb`; ONEFlux code, v1.3.7-rc
