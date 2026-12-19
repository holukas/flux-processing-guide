---
title: "Meteo logging and upload"
---

::: {.callout-note title="Summary"}
Loggers at the meteo stations record the meteo data at high resolution, mostly 1 min. [dataflow](scripts/dataflow.md) uploads the logger files to the raw bucket of the InfluxDB database, with timestamps in UTC.
:::

- **Boxes:** 8 (logging), 9 and 10 (upload) in the [processing chain](index.md).
- **Next step:** [meteo screening](Meteo_Screening.md).

## Logging

- **Time resolution:** high: mostly 1 min, sometimes 10 s or 30 min.
- **Runs on:** the loggers at the site.
- **Next step:** [upload](#upload).

The logger files are raw data. See [Raw and processed data](data/Raw_and_Processed.md).

*To be written.*

## Upload {#upload}

- **Input:** logger files from the [logging](#logging).
- **Output:** the raw meteo data in the raw bucket, data version `raw`, in the time resolution of the logger files.
- **Runs on:** the database server, a virtual machine (VM in the chart), automatically.
- **Next step:** [meteo screening](Meteo_Screening.md).

### Details

- **Filetypes:** [dataflow](scripts/dataflow.md) assigns a filetype to each file it recognizes. The filetype tells [dataflow](scripts/dataflow.md) how to read the file.
- **Timestamps:** converted to UTC on upload. See [Conventions](Conventions.md).
- **Corrections on upload:** errors with a clear cause and size are corrected in the filetype settings. Examples are a wrong gain, offset or calibration factor, a wrong unit or a logger clock error. The raw data files are not changed.
- **Left for the screening:** failures, spikes, drifts and errors of unclear size. The [meteo screening](Meteo_Screening.md) handles these problems.
- **Not uploaded:** values that are not a measurement, e.g. periods with the sensor removed, or error values.
- **Reasons:** the reason for every correction is written down.

Source: data rules of the Swiss FluxNet sites, December 2026 (internal documentation)
