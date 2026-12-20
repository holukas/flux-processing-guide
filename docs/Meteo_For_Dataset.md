---
title: "Additional meteo for dataset"
---

::: {.callout-note title="Summary"}
[diive](scripts/diive.md) notebooks merge the screened meteo data of both data versions and correct the merged 30-min data. The result is used as drivers in the flux post-processing chain and goes into the flux product.
:::

- **Box:** 18 in the [processing chain](index.md).
- **Notebooks:** `DatabaseInfluxDownloadSpecificVars.ipynb` and `DatabaseInfluxDownloadAllVarsOfMeasurements.ipynb`.
- **Input:** screened meteo data from the processed bucket, 30 min, both data versions.
- **Runs on:** a local installation, on demand. The notebooks need the `configs` and `configs_secret` folders.
- **Next step:** [flux post-processing chain](Processing_Levels.md#chain) and [flux product](Flux_Product.md).

## Steps

1. **Download:** the screened data from the processed bucket, both data versions.
2. **Merge:** the two versions into one series.
3. **Corrections:** on the merged 30-min series.
4. **Drivers:** gap-filled and prepared.
5. **Output:** the meteo data for the dataset.

## Two data versions

| Data version | Screened with |
|---|---|
| `meteoscreening_diive` | the [meteo screening](Meteo_Screening.md) in [diive](scripts/diive.md), the current method |
| `meteoscreening_mst` | the earlier MeteoScreeningTool (MST), now deprecated |

- **Merge:** data from `meteoscreening_diive` are used first. Data from `meteoscreening_mst` fill the remaining gaps.
- **MST data are not corrected for everything.** Problems can remain in the MST data, so they are checked with the corrections below.

## Corrections on the 30-min data

Some data need corrections that can only be made on the 30-min data, after the [meteo screening](Meteo_Screening.md). Problems that span years, sensors or data sources, or that need a reference series at 30 min, become visible in the merged 30-min record.

- **Logger clock errors:** a shifted block of timestamps. A heatmap of the daily cycle shows the shift. After the correction, e.g. the warmest hours must be around midday again. A clock error affects every variable of that logger.
- **Damaged periods:** compared day by day with a reference sensor, e.g. a sensor on the same tower or at a nearby station. Periods that cannot be repaired are removed and then gap-filled.
- **Sensor or logger changes:** a replaced sensor can cause a step in the series at the changeover. A reference series that spans the change shows the step and gives the correction. The measured series is kept, and a homogenized series is added.
- **Gap-filling per period:** no gap-filling model is trained across a sensor change.
- **Flags:** for filled values, e.g. `FLAG_<variable>_ISFILLED`, and the source of each value, e.g. `FLAG_<variable>_SOURCE`.
- **Resolution check:** the time resolution of the data must be 30 min.

## Preparing the drivers

- **Gap-filling:** the drivers need complete time series. The gaps are filled e.g. with XGBoost in [diive](scripts/diive.md), with lagged variants as additional features.
- **VPD:** calculated from gap-filled `TA` and `RH`.
- **Lagged variants:** e.g. the mean over the previous 3 hours (`MEAN3H`), and this mean shifted back in steps of 3 hours.
- **Time since precipitation:** the number of records since the last precipitation event.
- **Sensor changes:** if sensors or depths changed without overlap, the most similar series are merged.

## Use of the data

- **Drivers** for the flux post-processing chain, at L3.3 (USTAR threshold), L4.1 (gap-filling) and L4.2 (partitioning).
- **Flux product:** the meteo data go into the flux product.
- **Flags:** the fill and source flags go into the flux product too. They show which values are measured and which are gap-filled.
