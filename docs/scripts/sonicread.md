---
title: "sonicread"
resources:
  - manuals/*.pdf
---

::: {.callout-note title="Summary"}
sonicread logs the raw data of the sonic anemometer and the gas analyzers on site into one binary file per six hours, at 20 Hz. The files have no timestamps, variable names or units. [bico](bico.md) converts the files to CSV files.
:::

sonicread is a real-time logging script for eddy covariance raw data ([Eugster & Plüss, 2010](https://doi.org/10.1016/j.agrformet.2009.12.008)).

- **Output:** binary raw data files, 20 Hz, one file per six hours. The start time of each file is in its file name.
- **Not in the files:** timestamps, variable names and units. [bico](bico.md) adds names and units when it converts the files to CSV.
- **Runs on:** the data logger at the site.
- **Manuals:** [sonicread](manuals/sonicread_20190503.pdf) (2019), and the data acquisition programs for the [QCL](manuals/qcldoc_20200515.pdf) (2020) and the [LGR](manuals/lgrdoc_20180601.pdf) (2018) analyzers.

The file format is described in [EC raw data: sonicread](../data/Raw_Data_EC.md).
