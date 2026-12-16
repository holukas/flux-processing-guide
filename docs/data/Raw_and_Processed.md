---
title: "Raw and processed data"
---

::: {.callout-note title="Summary"}
Raw data are files generated directly by sensors and loggers. Any change to raw data, e.g. gap-filling or a flux calculation, makes them processed data.
:::

## Raw data

Raw data files are copied from the site to a central storage, where they are sorted into their destination folders.

## Processed data

Raw data are used to generate processed data.

Some examples:

- When the time series of air temperature has many gaps and is gap-filled, the gap-filled time series is processed data.
- Data from the sonic anemometers and gas analyzers (raw data) are used to calculate eddy covariance fluxes (processed data).

In this guide, the eddy covariance raw data are described in [EC raw data: sonicread](Raw_Data_EC.md) and [EC raw data: rECord](Raw_Data_EC_rECord.md). The database keeps the raw meteo data in a raw bucket and the screened meteo data in a processed bucket.
