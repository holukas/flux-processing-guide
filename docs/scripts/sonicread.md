---
title: "sonicread"
resources:
  - manuals/*.pdf
---

::: {.callout-note title="Summary"}
sonicread logs the raw data of the sonic anemometer and the gas analyzers on site into one binary file per six hours, at 20 Hz. The files have no timestamps, variable names or units. [bico](bico.md) converts the files to CSV files.
:::

sonicread is a real-time logging script for eddy covariance raw data [@eugster2010].

- **Output:** binary raw data files, 20 Hz, one file per six hours. The start time of each file is in its file name.
- **Not in the files:** timestamps, variable names and units. [bico](bico.md) adds names and units when it converts the files to CSV.
- **Runs on:** the data logger at the site.
- **Manuals:** [sonicread](manuals/sonicread_20190503.pdf) (2019), and the data acquisition programs for the [QCL](manuals/qcldoc_20200515.pdf) (2020) and the [LGR](manuals/lgrdoc_20180601.pdf) (2018) analyzers.

## Operation

sonicread runs on the data logger at the site and writes all instruments into one binary file. The current version is 9.04 (2021).

- **Sonic anemometer:** sonicread configures the sonic anemometer at the start and reads its records from a serial port. Supported are Solent sonic anemometers (e.g. R3-50, HS-50 and the older R2) and the Campbell CSAT3.
- **Gas analyzers:** separate acquisition programs read the gas analyzers (LI-7500, LI-7000, LI-7200, QCL, LGR). These programs send their records to sonicread through message queues.
- **One record:** sonicread adds the newest record of each gas analyzer to each record of the sonic anemometer. The sonic anemometer sets the time steps.
- **Late analyzer records:** if no new analyzer record has arrived, sonicread copies the previous one and sets the status code `0040`. After 5 copies in a row, the analyzer data are missing (code `0200`), and the analyzer block has only 2 bytes.
- **Checks:** sonicread checks the record numbers of the sonic anemometer for errors.
- **New file:** sonicread opens a new file after a set number of hours (`CHANGEFILE`, usually 6). The files follow fixed 6-hour blocks, e.g. starting at 01:00, 07:00, 13:00 and 19:00 CET. A file never starts at midnight.
- **After a failure:** a new file starts as soon as the instruments record again. This file ends just before the next block starts. Example: a file starts at 01:00 and stops at 01:23 because of a failure. The next file starts at 01:49 and runs until just before 07:00. At 07:00, the next full 6-hour block starts.
- **Settings:** the resource file `sonicrc` holds the data path, the baud rate, the file interval and the averaging of the sonic anemometer. sonicread reads the file again for each new file.
- **Monitoring:** sonicread sends data to a message queue at regular intervals. A display program, e.g. `sonicshow`, reads this queue to show the running acquisition.

The file format is described in [EC raw data: sonicread](../data/Raw_Data_EC.md).
