---
title: "Abbreviations"
tbl-colwidths: [20, 80]
---

::: {.callout-note title="Summary"}
The table lists the abbreviations of this guide and of common variable names, in alphabetical order. Each entry gives the full term and, where needed, a short explanation. Some abbreviations have more than one meaning. For these, the entry gives each meaning with its context.
:::

| Abbreviation | Meaning |
|---|---|
| AGC | Automatic gain control, a measure of the signal strength of an IRGA |
| AVG | Average, in variable names |
| BADM | Biological, ancillary, disturbance and metadata, the FLUXNET metadata format |
| BC | Below canopy, in FLUXNET codes, e.g. `SW_BC_IN` |
| CET | Central European Time, UTC+1. Local time in this guide, all year, without daylight saving time |
| CSV | Comma-separated values, a plain text file format |
| CUT | Constant USTAR threshold |
| DIF | Diffuse (radiation), e.g. `SW_DIF`, `PPFD_DIF` (FLUXNET codes) |
| DT | (1) Daytime partitioning method [@lasslop2010], e.g. `GPP_DT_VUT_REF` (FLUXNET, ICOS), `GPP_DT_uStar` (REddyProc), `GPP_DT_DV_CUT_50` ([diive](scripts/diive.md)). (2) Temperature difference, in `SAP_DT` (sap flow, FLUXNET codes) |
| DV | diive variant of the partitioning, in column suffixes, e.g. `_NT_DV`. See [L4.2](L4.2.md) |
| EC | Eddy covariance |
| EFDC | European Fluxes Database Cluster, where data for FLUXNET are uploaded |
| ERA | ERA reanalysis of the European Centre for Medium-Range Weather Forecasts (ECMWF); in the FLUXNET and ICOS products, meteo data downscaled from it, e.g. `TA_ERA` |
| ET | Evapotranspiration |
| FFT | Fast Fourier transform |
| FP | (1) Flux product: the dataset of fluxes, meteo and management data that the site team shares, e.g. in dataset names. See [Flux product](Flux_Product.md). (2) Flux partitioning: prefix of the parameter columns of REddyProc, e.g. `FP_beta` |
| GA | Gas analyzer |
| gfMDS, gfRF, gfXG | Gap-filling method in diive column names: MDS, random forest, XGBoost. See [L4.1](L4.1.md) |
| GPP | Gross primary production |
| H | Sensible heat flux |
| IN | Incoming, e.g. `SW_IN`, `LW_IN` |
| IRGA | Infrared gas analyzer |
| ISFILLED | Fill flag in diive column names: `0` measured, other values filled |
| IU | Instrument units: the raw unit of a sensor signal, e.g. mV; in ICOS variable names |
| JSB | JSBACH, a land surface model; in the FLUXNET and ICOS products, longwave radiation calculated with its algorithm, e.g. `LW_IN_JSB` |
| L0 … L4.2 | Processing levels of the fluxes in this guide, for example L1 for the final fluxes. See [processing levels](Processing_Levels.md#levels) |
| LE | Latent heat flux |
| LGR | Los Gatos Research laser analyzer |
| MAX | Maximum, e.g. `WS_MAX`. In EddyPro also the end of the time lag window, e.g. `CO2_TLAG_MAX` |
| MDS | Marginal distribution sampling, a gap-filling method |
| MEAS | Measured; in EddyPro the statistics of the gas signal as measured, e.g. `CO2_MEAS_MEDIAN` |
| MIN | (1) Minimum, e.g. the start of the time lag window in EddyPro, `CO2_TLAG_MIN`. (2) Minute, in time resolutions, e.g. `30MIN` |
| MST | MeteoScreeningTool, the deprecated tool for the meteo screening |
| NEE | Net ecosystem exchange (of CO~2~) |
| NT | Nighttime partitioning method [@reichstein2005], e.g. `GPP_NT_VUT_REF` (FLUXNET, ICOS), `GPP_NT_DV_CUT_50` ([diive](scripts/diive.md)). REddyProc names its nighttime results without NT, e.g. `GPP_uStar_f` |
| OF | ONEFlux variant of the partitioning, in column suffixes, e.g. `_NT_OF`. See [L4.2](L4.2.md) |
| OPENLAG | L0 run in preparation for L1, with a wide time lag window and no default lag |
| OUT | Outgoing, e.g. `SW_OUT`, `LW_OUT` |
| P | Precipitation (FLUXNET code) |
| PA | Atmospheric pressure (FLUXNET code) |
| PI | Principal investigator, the site team that processes and submits the data |
| PPFD | Photosynthetic photon flux density (FLUXNET code) |
| QCF | Overall quality flag |
| QCL | Quantum cascade laser, a laser gas analyzer |
| RECO | Ecosystem respiration |
| REF | (1) Reference USTAR scenario: the most representative of the up to 40 NEE versions of ONEFlux, e.g. `NEE_VUT_REF` (FLUXNET, ICOS). (2) Reference wavelength, in `SPEC_PRI_REF_IN` (FLUXNET codes) |
| RF | Random forest, a machine learning model, e.g. for gap-filling; suffix `gfRF` in [diive](scripts/diive.md) |
| RH | Relative humidity (FLUXNET code) |
| RP | REddyProc variant of the partitioning, in column suffixes, e.g. `_NT_RP`. See [L4.2](L4.2.md) |
| SA | Sonic anemometer |
| SCF | Spectral correction factor |
| SFN | Swiss FluxNet |
| SHAP | SHapley Additive exPlanations, a measure of feature importance in machine learning models |
| SIGMA | Standard deviation, e.g. `U_SIGMA`, `T_SONIC_SIGMA` (FLUXNET codes, EddyPro) |
| SSITC | Steady state and integral turbulence characteristics (test) |
| SWC | Soil water content (FLUXNET code) |
| TA | Air temperature (FLUXNET code) |
| TOA5 | Table-oriented ASCII file format of Campbell Scientific loggers |
| TS | Soil temperature (FLUXNET code) |
| USTAR | Friction velocity (u*) |
| UTC | Coordinated Universal Time. The database stores timestamps in UTC |
| VM | Virtual machine |
| VPD | Vapor pressure deficit |
| VUT | Variable USTAR threshold, one threshold per year |
| WPL | Webb-Pearman-Leuning correction for density fluctuations |
