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
| [L1.1](L1.md#l1.1) | Self-heating correction of the CO2 fluxes of an open-path IRGA, where needed |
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
- **Input:** the EddyPro output of the [L1 final flux run](L1.md). For an open-path IRGA, the CO2 fluxes after the [L1.1 self-heating correction](L1.md#l1.1), where needed.
- **Drivers:** screened meteo data from the [additional meteo for dataset](Meteo_For_Dataset.md), at L3.3, L4.1 and L4.2.
- **Management data:** from the [management data](Management_Data.md). The management data were used at L4.1 in the past. At L3.2, they are so far only used as a reference.
- **Runs on:** a local installation, on demand.
- **Next step:** [flux product](Flux_Product.md).

### Levels and flags

- **Guidelines:** the chain follows community guidelines [@aubinet2012; @sabbatini2018].
- **Flags, not deletions:** L2, L3.2 and L3.3 only create flags. No data are removed there.
- **Temporary QCF:** after L2, the L2 flags remove rejected records before the outlier tests in L3.2.
- **Final QCF:** L3.4 combines all flags. Gap-filling and partitioning use the filtered fluxes.
- **Three USTAR scenarios** give three versions of NEE, N2O and CH4. See [L3.3](L3.3.md).
- **Uncertainty:** random, USTAR and joint uncertainty of the gap-filled fluxes. See [uncertainty](L4.1.md#uncertainty).

### Tools

- **[diive](scripts/diive.md):** the notebook `FluxPostProcessingChain.ipynb` runs all levels, from L2 to L4.2. From v0.93.0 on, the notebook also detects the USTAR thresholds. Earlier versions apply given thresholds.
- **Branching:** each level returns a new state, so a level can run several times from the same input, e.g. three gap-filling methods from the same L3.3 state.
- **ONEFlux and REddyProc:** [diive](scripts/diive.md) can reproduce ONEFlux and REddyProc for the USTAR detection, the MDS gap-filling and the partitioning. The reproduced results are used for comparisons with FLUXNET and ICOS products.
- **REddyProc** [@wutzler2018]: an R package for the USTAR detection, MDS gap-filling and partitioning. Earlier datasets used it for L3.3 to L4.2. The REddyProc output columns are listed in [Output columns](data/EddyPro_FLUXNET_Columns.qmd#reddyproc).
- **ONEFlux** [@pastorello2020]: the pipeline FLUXNET and ICOS use for their post-processing. See [Sharing with FLUXNET](Sharing_FLUXNET.md).

Sources: [diive notebook `FluxPostProcessingChain.ipynb`](https://github.com/holukas/diive/blob/indev/notebooks/FluxPostProcessingChain.ipynb); [diive flux post-processing methods](https://github.com/holukas/diive/blob/indev/docs/flux_postprocessing.md); Wutzler et al. [@wutzler2018]; Pastorello et al. [@pastorello2020]
