---
title: "Starting a new site"
tbl-colwidths: [35, 65]
---

::: {.callout-note title="Summary"}
This page gives the order of the steps at a new eddy covariance site, the facts to record in the field, good practice for the measurements and the software for each step. The other pages describe each step in detail.
:::

## Order of the steps {#steps}

During the year:

1. **Installation:** the instruments and loggers are installed. The setup is recorded in the [site logbook](#logbook).
2. **Raw data logging:** [sonicread](scripts/sonicread.md) or [rECord](scripts/rECord.md) logs the 20 Hz data. The data logger is checked regularly. See [raw data logging](Raw_Data_Logging.md).
3. **Meteo logging and upload:** the meteo loggers record the meteo data, and [dataflow](scripts/dataflow.md) uploads them. See [meteo logging](Meteo_Logging.md).
4. **L0 runs:** preliminary fluxes for checks, e.g. of the time lag and the sonic orientation. See [L0](L0.md).
5. **Meteo screening:** the meteo data are screened and resampled to 30 min. See [meteo screening](Meteo_Screening.md).
6. **Management records:** the field management is written down. See [management data](Management_Data.md).

After the year is complete:

7. **Meteo for EddyPro:** see [Meteo for EddyPro](Meteo_For_EddyPro.md).
8. **L1 run** and, for an open-path IRGA, the [L1.1 self-heating correction](L1.md#l1.1). See [L1](L1.md).
9. **Post-processing:** L2 to L4.2. See [processing levels](Processing_Levels.md).
10. **Flux product** and the upload to FLUXNET. See [flux product](Flux_Product.md) and [sharing with FLUXNET](Sharing_FLUXNET.md).

## Site logbook {#logbook}

Each field event is written down in the site logbook with its date and time. The site metadata are kept in the internal metadata of the group.

| Record | Used in |
|---|---|
| Sonic anemometer: model, serial number, height, north offset | [L1 metadata](L1.md#metadata); the [wind direction check](L0.md#wind-direction) confirms the north offset |
| Gas analyzers: model, serial number, separation from the sonic (northward, eastward, vertical) | [L1 metadata](L1.md#metadata) |
| Closed-path analyzers: inlet tube length and flow rate | the time lag, see [L0](L0.md) |
| Canopy height, with the dates of each change, e.g. after a harvest | [L1 metadata](L1.md#metadata), dynamic metadata file |
| Installation, removal and exchange of each instrument, with date and time | the [L1 settings periods](L1.md#eddypro-settings); the [sensor changes](Meteo_For_Dataset.md#corrections-on-the-30-min-data) of the meteo data |
| Meteo sensors: variable, position, height or depth, replicate | the [variable names](Conventions.md#variable-names); the BADM files for [FLUXNET](Sharing_FLUXNET.md) |
| Logger clock corrections | the [clock corrections](Meteo_For_Dataset.md#corrections-on-the-30-min-data) of the meteo data |
| Maintenance and calibration, e.g. cleaning, zero and span checks | the [L2 flags](L2.md), e.g. the signal strength; [troubleshooting](Troubleshooting.md) |
| Management events: date, type, field | [management data](Management_Data.md) |

## Good measurement practice {#practice}

- **Site:** a homogeneous surface with enough fetch in the main wind directions [@aubinet2012]. See [footprint](Basics.md#footprint).
- **Instrument height:** well above the canopy, so that the instruments measure the flux of the whole surface.
- **Flow distortion:** the sonic anemometer points into the main wind direction, on a boom away from the tower.
- **Level sonic:** the sonic anemometer is mounted level. The [coordinate rotation](Basics.md#corrections) corrects small tilts only.
- **Separation:** the gas analyzer is close to the sonic anemometer, but outside its measuring volume. Larger separations increase the high-frequency losses. See [L1 metadata](L1.md#metadata).
- **Open-path IRGAs:** mounted with a small tilt, as the manufacturer recommends, so that water runs off the windows. The windows are cleaned regularly and after rain, dust or snow. A low signal strength shows dirty windows. See [L2](L2.md).
- **Closed-path analyzers:** the inlet filter and the pump flow are checked regularly. A change of the flow changes the time lag.
- **Calibration:** the gas analyzers are calibrated as the manufacturer specifies. Each calibration is written down in the site logbook.
- **Clocks:** the clocks of all loggers are synchronized and run in CET. See [timestamps](Conventions.md#timestamps).
- **Radiation sensors:** level and clean.
- **Diagnostics:** the diagnostic values of the sonic anemometer and the gas analyzers are logged, e.g. the signal strength.

## Software {#software}

| Step | Tool of the group | Public alternative |
|---|---|---|
| Raw data logging | [sonicread](scripts/sonicread.md) (no repository), [rECord](scripts/rECord.md) (not public) | the logging software of the data logger or of the instrument manufacturer |
| Conversion of binary files | [bico](scripts/bico.md) | not needed for CSV raw data |
| Flux calculation | [fluxrun](scripts/fluxrun.md), which runs EddyPro | EddyPro of LI-COR, which is free |
| Meteo upload | [dataflow](scripts/dataflow.md) (not public) | logger files or a database of the site |
| Post-processing | [diive](scripts/diive.md) | REddyProc [@wutzler2018]; ONEFlux [@pastorello2020] |

See [Scripts](scripts/index.md) for the repositories.

## Contact {#contact}

Questions about the guide or the data go to the [Grassland Sciences group](https://gl.ethz.ch/) at ETH Zurich.
