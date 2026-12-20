---
title: "Flux Processing Guide"
---

::: {.callout-note title="Summary"}
This guide is from the [Grassland Sciences group](https://gl.ethz.ch/) at ETH Zurich. It describes the chain from raw eddy covariance and meteo data to quality-controlled fluxes and the flux product. The chart shows each step as a numbered box that links to its page.
:::

Numbers in brackets refer to the boxes in the chart.

<!-- Inline, not as an image, so the chart follows the site's light/dark toggle. -->
```{=html}
<div class="chain-chart" data-src="images/processing-chain.svg">
{{< include images/processing-chain.svg >}}
</div>
```

## Basics for data users {#basics}

- **Eddy covariance:** measures the exchange of gases and energy between the surface and the air. Fast measurements (20 Hz) of the vertical wind and of the gas concentrations give one flux per 30 min.
- **Gas analyzers:** IRGAs (infrared gas analyzers) measure CO~2~ and H~2~O. An open-path IRGA measures in the free air, a closed-path IRGA through an inlet tube. QCL and LGR laser analyzers measure N~2~O and CH~4~.
- **Time lag:** the delay between the wind and the gas measurement. EddyPro finds the lag of each record, usually at the maximum covariance. The [L0 run](L0.md#time-lags-openlag) checks that the lags stay in the expected range.
- **USTAR:** the friction velocity u\*, calculated from the momentum flux [@stull1988]: u\* = (mean(u′w′)² + mean(v′w′)²)^1/4^. USTAR is a measure of the mechanical turbulence. At low USTAR, mostly on calm nights, the turbulent mixing is weak. Part of the exchange then goes by advection, e.g. by drainage flows, and the eddy covariance system does not measure it. The measured flux, even with the storage term, then underestimates the real exchange [@aubinet2012; @papale2006]. These records are flagged in [L3.3](L3.3.md).
- **Storage term:** gas that collects in the air below the sensor. It is added to the flux in [L3.1](L3.1.md). A vertical profile of concentrations gives the best storage term, but a profile is often not available. For now, the one-point storage term of EddyPro is used: the change in concentration at the sensor height only.
- **QCF:** the overall quality flag of each record, `0` best, `1` OK, `2` bad. See [QCF](QCF.md).
- **Gap-filling:** missing records are filled with modeled values in [L4.1](L4.1.md).
- **Partitioning:** NEE is split into GPP and RECO in [L4.2](L4.2.md).
- **Signs and timestamps:** see [Conventions](Conventions.md). Other abbreviations: see [Abbreviations](Abbreviations.md).
- **New site:** the order of the steps, the site logbook and good measurement practice are on the page [Starting a new site](New_Site.md).
- **Problems:** known problems and their fixes are on the page [Troubleshooting](Troubleshooting.md).
- **More:** the flux equation, the corrections, the footprint, the energy fluxes and a reading list are on the page [Eddy covariance basics](Basics.md).

## Time resolution

The pills at the bottom of the boxes show the time resolution of the data.

- **Eddy covariance raw data:** 20 Hz. From L0 on, the fluxes calculated from the raw data have a time resolution of 30 min.
- **Meteo data:** high resolution (mostly 1 min or 10 min, sometimes 10 s or 30 min) in the logger files, the upload and the raw bucket.
- **From the meteo screening on:** 30 min. The screening resamples the data.

## Processing levels {#processing-levels}

The fluxes pass through processing levels, from L0 (preliminary fluxes) to L4.2 (partitioning). L3.4 gives the quality-checked measured fluxes. From L4.1 on, the fluxes also contain modeled values. The [processing levels](Processing_Levels.md#levels) page lists all levels.

## Eddy covariance

- **[Raw data logging](Raw_Data_Logging.md) (1, 2):** a logging script on the data logger at the site records the raw data at 20 Hz.
  - [sonicread](scripts/sonicread.md) writes binary files (1). Format: [EC raw data: sonicread](data/Raw_Data_EC.md).
  - [rECord](scripts/rECord.md) writes CSV files in TOA5 format (2). Format: [EC raw data: rECord](data/Raw_Data_EC_rECord.md).
- **[Raw data conversion](Raw_Data_Logging.md#conversion) (3, 16):** [bico](scripts/bico.md) converts the binary files from [sonicread](scripts/sonicread.md) to CSV files.
  - Files from [rECord](scripts/rECord.md) are already CSV files and skip this step.
- **[L0 · Preliminary run](L0.md) (4, 5):** [fluxrun](scripts/fluxrun.md) runs EddyPro on the raw CSV files, with relaxed settings and a wide time lag window.
  - The preliminary fluxes are used for checks: complete data, plausible fluxes, time lags, wind direction.
  - The preliminary fluxes are also used to refine the settings for L1, e.g. the time lag.
- **[L1 · Final flux run](L1.md) (6, 7):** the final [fluxrun](scripts/fluxrun.md) run, with the refined settings, on the same raw data.
  - The L1 run also uses 6 meteo variables as input (17).
  - The result is the EddyPro output at 30 min. All later steps use this output.
  - [L1.1](L1.md#l1.1): for an open-path IRGA, the CO~2~ fluxes are corrected for the self-heating of the sensor, where needed. L1.1 is not a box in the chart.

## Meteo

- **[Meteo logging](Meteo_Logging.md) (8):** meteo stations on site record the meteo data.
- **[Meteo upload](Meteo_Logging.md#upload) (9, 10):** [dataflow](scripts/dataflow.md) uploads the logger files to the raw bucket of the InfluxDB database.
- **[Meteo screening](Meteo_Screening.md) (11, 12):** a [diive](scripts/diive.md) notebook screens the meteo data, resamples them to 30 min and uploads them to the processed bucket.
- **[Meteo for EddyPro](Meteo_For_EddyPro.md) (17):** a [diive](scripts/diive.md) notebook formats 6 screened meteo variables for the L1 run.
- **[Additional meteo for dataset](Meteo_For_Dataset.md) (18):** [diive](scripts/diive.md) notebooks merge the screened meteo data from both screening tools, correct them on the 30-min data and write them for the dataset.
  - The merged meteo data are drivers for the [diive](scripts/diive.md) flux post-processing chain.
  - The merged meteo data also go into the flux product.

## Management

- **[Management data](Management_Data.md) (15):** field records.
  - The management data were used at L4.1 (gap-filling) in the past. At L3.2 (outlier flagging), they are so far only used as a reference.
  - Relevant management data also go into the flux product.

## Flux processing

- **[Flux post-processing chain](Processing_Levels.md#chain) (13):** the notebook `FluxPostProcessingChain.ipynb` processes the L1 fluxes from L2 to L4.2.
  - Meteo drivers are used at L3.3 (USTAR threshold), L4.1 (gap-filling) and L4.2 (partitioning).
- **[Flux product](Flux_Product.md) (14):** fluxes, meteo data and management data.

## Scripts

- **[sonicread](scripts/sonicread.md)** logs eddy covariance raw data on site as binary files.
- **[rECord](scripts/rECord.md)** logs eddy covariance raw data on site as CSV files.
- **[bico](scripts/bico.md)** converts the binary raw data written by [sonicread](scripts/sonicread.md) to CSV files for EddyPro.
- **[fluxrun](scripts/fluxrun.md)** runs EddyPro on the raw data files, converted by [bico](scripts/bico.md) or written directly by [rECord](scripts/rECord.md).
- **[dataflow](scripts/dataflow.md)** finds logger files, assigns a filetype and uploads the data to the database.
- **[diive](scripts/diive.md)** screens the meteo data and runs the flux post-processing chain.
