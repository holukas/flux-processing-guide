---
title: "Conventions"
---

::: {.callout-note title="Summary"}
Local time in all steps is CET without daylight saving time. The database stores timestamps in UTC, at the end of each averaging period. Meteo variables are named `VAR_H_V_R`. Each variable in the database carries a data version. Missing values in files for EddyPro and FLUXNET are `-9999`.
:::

## Timestamps

- **Local time:** CET (UTC+1), all year, without daylight saving time.
- **Database:** timestamps mark the end of the averaging period (`TIMESTAMP_END`), stored in UTC. Data are converted to UTC on upload and back to CET on download.
- **Raw eddy covariance files:** CET. The clock of the data logger runs in CET, so the times in the file names of [sonicread](scripts/sonicread.md) and [rECord](scripts/rECord.md) are CET.
- **EddyPro output:** `TIMESTAMP_END`, CET. EddyPro takes the time from the file name.
- **[diive](scripts/diive.md):** works internally with the middle of the averaging period (`TIMESTAMP_MIDDLE`).
- **Flux products:** `TIMESTAMP_MIDDLE`, CET. `09:15` covers 09:00 to 09:30. With end timestamps, a daily sum adds the record that ends at midnight to the next day.
- **FLUXNET upload:** `TIMESTAMP_START` and `TIMESTAMP_END`, format `YYYYMMDDhhmm`, local standard time. See [Sharing with FLUXNET](Sharing_FLUXNET.md).

## Signs

- **Fluxes:** a positive flux goes up, away from the surface. A negative flux goes down, into the surface.
- **NEE:** negative when the ecosystem takes up CO~2~, positive when the ecosystem releases CO~2~.
- **GPP and RECO:** positive. GPP = RECO − NEE.

## Day and night {#day-and-night}

- **Potential radiation `SW_IN_POT`:** the radiation at the top of the atmosphere. [diive](scripts/diive.md) calculates `SW_IN_POT` from the site coordinates and the true solar time, as ONEFlux does. The value is the mean over each averaging period.
- **Two kinds of night:** the flags and filters of [diive](scripts/diive.md) use `SW_IN_POT`. The published methods for the USTAR detection, the gap-filling and the partitioning have their own definitions of night. These definitions are part of each method.

### Flags and filters

- **One rule:** all flags and filters of [diive](scripts/diive.md) use the same night: `SW_IN_POT` below 20 W m⁻². `SW_IN_POT` is never missing, so every record is day or night.
- **One flag:** the flux post-processing chain writes the flag `NIGHTTIME` once, at its start. All its steps read this flag, and the output contains it. The EddyPro column `NIGHT` is not used.

| Step | Night | Setting |
|---|---|---|
| [QCF](QCF.md#day-and-night), day and night settings | `NIGHTTIME`: `SW_IN_POT` below 20 W m⁻² | the threshold can be changed |
| [L3.2](L3.2.md), tests for day and night, negative values at night | `NIGHTTIME` | |
| [L4.1](L4.1.md), XGBoost with wet nights | `NIGHTTIME` | |
| [Meteo screening](Meteo_Screening.md), outlier tests and QCF | `SW_IN_POT` below 20 W m⁻² | |
| Meteo screening, radiation offset | sun below the horizon | |
| EddyPro column `NIGHT` | set in EddyPro, see [variable names](data/EddyPro_FLUXNET_Columns.qmd) | |

### Fixed by the method

These thresholds use the measured `SW_IN`. They are fixed, so that the results stay the same as in ONEFlux, REddyProc and the publications. [diive](scripts/diive.md) uses the same values as the source.

| Step | Night | Source |
|---|---|---|
| [L3.3](L3.3.md), USTAR detection, moving point method (ONEFlux) | `SW_IN` below 10 W m⁻² | ONEFlux, `ustar_mp`, `SWIN_FOR_NIGHT` |
| L3.3, USTAR detection, change point method (ONEFlux) | `SW_IN` below 5 W m⁻² | ONEFlux, `ustar_cp`, `launch.m` |
| L3.3, USTAR detection (REddyProc) | `SW_IN` below 10 W m⁻² | REddyProc, `swThr` |
| [L4.1](L4.1.md), MDS, symmetric mean | day: `SW_IN` 20 W m⁻² and above | Vekuri et al. [@vekuri2023] |
| [L4.2](L4.2.md), nighttime method, `diive` and `oneflux` | `SW_IN` below 10 W m⁻² and sun below the horizon | ONEFlux, `partition/nighttime.py` |
| L4.2, nighttime method, `reddyproc` | `SW_IN` 10 W m⁻² or below and `SW_IN_POT` 0 | REddyProc; the paper uses 20 W m⁻² [@reichstein2005] |
| L4.2, daytime method, `diive` and `oneflux` | `SW_IN` 4 W m⁻² or below | ONEFlux, `partition/daytime.py`; Lasslop et al. [@lasslop2010] |
| L4.2, daytime method, `reddyproc` | `SW_IN` 4 W m⁻² or below and `SW_IN_POT` 0 | REddyProc; Lasslop et al. [@lasslop2010] |

Sources: diive code, `potrad` (`diive/variables/radiation.py`), the QCF, the outlier tests, the USTAR detection, the MDS gap-filling and the partitioning; ONEFlux code, v1.3.7-rc; REddyProc code, v1.3.4

## Variable names

Meteo variables are named `VAR_H_V_R`:

| Part | Meaning | Examples |
|---|---|---|
| `VAR` | variable, mostly FLUXNET codes | `TA`, `SWC`, `TS` |
| `H` | horizontal position | `T1` tower, `M1` mast, `GF1` grassland floor, `FF1` forest floor |
| `V` | height, or depth in the soil, in metres | `35`, `1.5`, `0.10` |
| `R` | replicate at the same position | `1`, `2` |

- **Examples:** `TA_T1_35_1`, `SWC_FF1_0.10_1`, `TS_GF2_0.50_1`.
- **The position is read from the end** of the name, because some names carry extra parts.
- **Sensor exchange:** a sensor that replaces another sensor at the same position and height or depth continues the series. The new sensor keeps the replicate number, also when it is another model. A new replicate number is only for a sensor that measures in parallel or at another position. Source: data rules of the Swiss FluxNet sites, December 2026 (internal documentation).
- **Campbell loggers** do not allow `.` in names and use `x` instead, e.g. `0x02`.
- **No special characters** such as umlauts in variable, site, file or folder names.
- **Sites:** `CC-SSS`, e.g. `CH-DAV` in Swiss FluxNet. The official FLUXNET identifier is written `CH-Dav`.
- **Other formats:** FLUXNET and EddyPro use numbers for the position, e.g. `TA_1_1_1`. In these formats, the second number is a level counted downward, not a height. See [variable names for FLUXNET](Sharing_FLUXNET.md#variable-names). [diive](scripts/diive.md) renames the variables for these formats. See [Biomet data](Meteo_For_EddyPro.md#variables).

Source: [Swiss FluxNet naming convention](https://www.swissfluxnet.ethz.ch/index.php/data/variables/naming-convention/)

## Data versions

Each variable in the database carries a data version:

| Data version | Content |
|---|---|
| `raw` | raw meteo data, uploaded by [dataflow](scripts/dataflow.md) |
| `meteoscreening_diive` | screened meteo data, 30 min, from the [meteo screening](Meteo_Screening.md) |
| `meteoscreening_mst` | older screened meteo data, from the deprecated MeteoScreeningTool (MST); not corrected for everything, so problems can remain |
| `eddypro_level-0` | L0 fluxes from EddyPro, preliminary |

## Missing values

- **Files for EddyPro and FLUXNET:** `-9999`.
- **[rECord](scripts/rECord.md) raw data files:** `"NAN"`.
- **Database and [diive](scripts/diive.md):** empty values (`NaN`), no code.
