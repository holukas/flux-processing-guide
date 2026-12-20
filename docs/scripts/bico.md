---
title: "bico"
---

::: {.callout-note title="Summary"}
bico converts the binary raw data files from [sonicread](sonicread.md) to CSV files with a regular format that EddyPro can read. It adds variable names and units and writes one CSV file per raw data file.
:::

Raw data files from [rECord](rECord.md) are already CSV files and need no conversion.

- **Input:** binary raw data files from [sonicread](sonicread.md), 20 Hz.
- **Output:** one CSV file per raw data file with a 3-row header, optionally gzip-compressed.
- **Regular format:** EddyPro needs the same number of values in every row. The binary files from [sonicread](sonicread.md) are irregular.
- **Readable:** unlike the binary files, the CSV files are human-readable.
- **Data-block specs:** a data-block spec for each instrument describes the byte layout of that instrument. With these specs, bico decodes every file into labelled columns. bico supports sonic anemometers and gas analyzers (IRGA, QCL, LGR).
- **Units:** each data-block spec gives a divisor and an offset per variable. bico divides the raw integer by the divisor and subtracts the offset, so the CSV file holds physical units, e.g. wind in m s⁻¹. The data-block specs and their documentation: [bico data blocks](https://github.com/holukas/bico/tree/master/bico/settings/data_blocks).
- **Also writes:** per-file statistics, optional plots, a log and a copy of the settings used, all in one output folder per run.
- **Runs on:** a local installation, automatically from the command line, and on demand with a terminal interface when the fluxes are finalized.

bico is built for the binary format of the ETH Grassland Sciences group. bico is not a general converter. The format itself is described in [EC raw data: sonicread](../data/Raw_Data_EC.md).

Source code and installation: [github.com/holukas/bico](https://github.com/holukas/bico)
