---
title: "rECord"
---

::: {.callout-note title="Summary"}
rECord logs the raw data of the sonic anemometer and the gas analyzers on site into one CSV file per 30 min, at 20 Hz. rECord is an updated version of [sonicread](sonicread.md), in use since 2023. The rECord files need no conversion.
:::

rECord (Robust Eddy Covariance Data Acquisition) is a logging script for eddy covariance raw data, first used at CH-FRU in 2023. It reads the sonic anemometer over a serial port, merges in the gas analyzer records and writes the combined records to files.

- **Output:** CSV files in TOA5 format, 20 Hz, with a 4-row header. After recording, the files are compressed (`.gz`) to save storage space.
- **No conversion needed:** the files go directly to [fluxrun](fluxrun.md), without [bico](bico.md).
- **Runs on:** the data logger at the site, a Linux computer.

## Operation

This page describes rECord version 0.4.16, as of July 2026.

- **Sonic anemometer:** sets the timing. Each sonic record becomes one row in the file, at 20 Hz. Supported are the Gill HS-50 and the Gill R3-50.
- **Time of a row:** the files have no timestamp column. The time of a row follows from the file name and the 20 Hz rate.
- **Record check:** rECord checks the record counter of the sonic anemometer. After a lost record, rECord starts the reading again.
- **Gas analyzers:** a separate process reads each analyzer and sends its records to rECord on the same computer. rECord puts each analyzer record into the row of the matching sonic record. This also works when an analyzer runs faster or slower than the sonic anemometer, or sends its records in bursts.
- **Missing analyzer records:** replaced by the last valid record, up to a set number of times. After that, the values are missing.
- **Status:** one status column per analyzer marks rows where data were missing, repeated, sorted in late or discarded.
- **Files:** a new file starts every 30 min. The finished file is then compressed.
- **Settings:** two TOML files, one for rECord (variables, units, file format, instruments) and one with the settings sent to the sonic anemometer.
- **Monitoring:** once per second, rECord sends a summary of the sonic data and of the analyzer buffers to display programs on the same computer, e.g. [ecvis](https://github.com/holukas/record-ec-visualizer-tui), a terminal dashboard.

## Differences to sonicread

- **Files:** [sonicread](sonicread.md) writes binary files every six hours. rECord writes CSV files every 30 min, with variable names and units, so the files need no conversion with [bico](bico.md). The [comparison of the two logging scripts](../Raw_Data_Logging.md#two-logging-scripts) gives more details.
- **Regular rows:** in a [sonicread](sonicread.md) file, the analyzer block has only 2 bytes when its data are missing, so the records differ in length. rECord writes all columns in every row and marks missing values.
- **Late analyzer records:** [sonicread](sonicread.md) copies the previous record. rECord also sorts a late record into the row of its matching sonic record.
- **Sonic anemometers:** [sonicread](sonicread.md) supports Solent sonic anemometers and the Campbell CSAT3. rECord supports the Gill HS-50 and the Gill R3-50.

The file format is described in [EC raw data: rECord](../data/Raw_Data_EC_rECord.md).

The source code of rECord is not public.
