---
title: "Flux post-processing chain"
---

::: {.callout-note title="Summary"}
[diive](scripts/diive.md) processes the L1 fluxes in levels, from L2 (quality flags) to L4.2 (partitioning), with the notebook `FluxPostProcessingChain.ipynb`. Screened meteo data are used as drivers at L3.3, L4.1 and L4.2. Management data are used at L4.1 and, so far only as a reference, at L3.2.
:::

- **Box:** 13 in the [processing chain](index.md).
- **Input:** the EddyPro output of the [L1 final flux run](L1.md). For an open-path IRGA, the CO2 fluxes after the [L1.1 self-heating correction](L1.md#l1.1), where needed.
- **Drivers:** screened meteo data from the [additional meteo for dataset](Meteo_For_Dataset.md), at L3.3, L4.1 and L4.2.
- **Management data:** from the [management data](Management_Data.md). The management data were used at L4.1 in the past. At L3.2, they are so far only used as a reference.
- **Runs on:** a local installation, on demand.
- **Next step:** [flux product](Flux_Product.md).

## Levels


| Level | Step |
|---|---|
| [L2](L2.md) | Quality flag expansion |
| [L3.1](L3.1.md) | Storage correction |
| [L3.2](L3.2.md) | Outlier flagging |
| [L3.3](L3.3.md) | USTAR threshold detection, on nighttime NEE that passed the checks so far |
| [L3.4](QCF.md#l3.4) | Overall quality flag QCF |
| [L4.1](L4.1.md) | Gap-filling |
| [L4.2](L4.2.md) | Partitioning of NEE; of ET optional, not by default |

## Levels and flags

- **Guidelines:** the chain follows community guidelines (Aubinet et al., 2012; Sabbatini et al., 2018).
- **Flags, not deletions:** L2, L3.2 and L3.3 only create flags. No data are removed there.
- **Temporary QCF:** after L2, the L2 flags remove rejected records before the outlier tests in L3.2.
- **Final QCF:** L3.4 combines all flags. Gap-filling and partitioning use the filtered fluxes.
- **Three USTAR scenarios** give three versions of NEE, N2O and CH4. See [L3.3](L3.3.md).
- **Uncertainty:** random, USTAR and joint uncertainty of the gap-filled fluxes. See [uncertainty](L4.1.md#uncertainty).

## Tools

- **[diive](scripts/diive.md):** the notebook `FluxPostProcessingChain.ipynb` runs all levels, from L2 to L4.2. From v0.93.0 on, the notebook also detects the USTAR thresholds. Earlier versions apply given thresholds.
- **Branching:** each level returns a new state, so a level can run several times from the same input, e.g. three gap-filling methods from the same L3.3 state.
- **ONEFlux and REddyProc:** [diive](scripts/diive.md) can reproduce ONEFlux and REddyProc for the USTAR detection, the MDS gap-filling and the partitioning. The reproduced results are used for comparisons with FLUXNET and ICOS products.
- **REddyProc** (Wutzler et al., 2018): an R package for the USTAR detection, MDS gap-filling and partitioning. Earlier datasets used it for L3.3 to L4.2. The REddyProc output columns are listed in [Output columns](data/EddyPro_FLUXNET_Columns.qmd#reddyproc).
- **ONEFlux** (Pastorello et al., 2020): the pipeline FLUXNET and ICOS use for their post-processing. See [Sharing with FLUXNET](Sharing_FLUXNET.md).

Sources: [diive notebook `FluxPostProcessingChain.ipynb`](https://github.com/holukas/diive/blob/indev/notebooks/FluxPostProcessingChain.ipynb); [diive flux post-processing methods](https://github.com/holukas/diive/blob/indev/docs/flux_postprocessing.md); Wutzler et al. (2018); Pastorello et al. (2020)
