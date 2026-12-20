---
title: "Sharing with FLUXNET"
---

::: {.callout-note title="Summary"}
The L1 fluxes and the meteo data are uploaded to FLUXNET through the European Fluxes Database Cluster (EFDC), with metadata in BADM files. FLUXNET then runs the outlier removal, USTAR filtering, gap-filling and partitioning with its own scripts.
:::

## Upload content

- **L1 fluxes:** for an open-path IRGA, the CO~2~ fluxes after the [L1.1 self-heating correction](L1.md#l1.1), where it was applied. Not outlier-removed, not USTAR-filtered, not gap-filled, not partitioned. FLUXNET does these steps with its own scripts. See [L1](L1.md).
- **Clearly wrong data:** set to `-9999` before the upload, e.g. fluxes from a defective sensor that still produced data, or periods with low signal strength ("soft QC").
- **Flux variables:** from the EddyPro output, renamed to FLUXNET codes. Only the most relevant variables are uploaded, not all of them.
- **The EddyPro `*_fluxnet_*` file** cannot be uploaded as it is, despite its name. Its columns: [Output columns](data/EddyPro_FLUXNET_Columns.qmd#eddypro). For older years, that file has [empty SSITC flags](L1.md#known-issues).
- **Meteo data:** from the meteo files, not from the EddyPro output, which has meteo values only where fluxes were calculated. See [Meteo for EddyPro](Meteo_For_EddyPro.md).
- **BADM files:** metadata about the site and the variables are part of the upload.

FLUXNET calls the uploaded data Level-2: original data from the PI, checked or filtered only for out-of-range values or clearly wrong data. FLUXNET Level-2 is the L1 of this guide.

## Metadata

| Item | Example |
|---|---|
| Site ID, `CC-SSS`: two-letter country code, three-letter site code, in the FLUXNET spelling | `CH-Dav` |
| Latitude and longitude, WGS 84, at least 4 decimals | `46.815333` / `9.855972` |
| Time zone of the site, as a time series if it changed | `UTC+1` |
| Height of the gas analyzer | `30.0 m` |

## File format

| Item | Value |
|---|---|
| File type | CSV with comma separator, or Excel |
| First line | variable codes, no units row; the units are those of the variable codes |
| Missing values | `-9999` |
| Timestamps | `TIMESTAMP_START` and `TIMESTAMP_END` in the first two columns, format `YYYYMMDDhhmm` |
| Midnight | `0000` of the following day |
| Time | local standard time, no daylight saving time |
| Time resolution | 30 min (60 min is also accepted) |
| Files | one file per year |
| Variable names | FLUXNET codes with a position suffix, e.g. `FC_1_1_1`, `TS_1_2_1`. See [variable names](#variable-names) |
| Characters | standard ASCII only, also in the "data info" field of the upload |
| Compression | not accepted |

Example for 2020:

| | First | Last |
|---|---|---|
| `TIMESTAMP_START` | `202001010000` | `202012312330` |
| `TIMESTAMP_END` | `202001010030` | `202101010000` |

**Excel files:**

- Only the first sheet is read.
- The first row holds the variable codes.
- Cells hold numbers only, e.g. no text or `#DIV/0!`.
- Empty cells are filled with `-9999`, because the import stops at the first empty cell of the date column.

Source: [EFDC, data submission, general information](https://www.europe-fluxdata.eu/home/guidelines/how-to-submit-data/general-information)

## Variable names {#variable-names}

Each variable code gets three numbers, `VAR_x1_x2_x3`:

| Number | Meaning | Example |
|---|---|---|
| `x1` | horizontal position: the location of the sensor within the site | `TS_1_x_x`, `TS_2_x_x` at two locations |
| `x2` | vertical level: height above ground or depth in the soil, numbered downward | `TS_1_1_x`, `TS_1_2_x` at two depths |
| `x3` | replicate at the same position and level | `TS_1_1_1`, `TS_1_1_2` |

- **Single sensor:** `_1_1_1`. Every variable needs all three numbers.
- **Levels are numbers, not heights:** the same number can mean different depths at different locations. For example, the fourth sensor of two soil profiles is `TS_1_4_1` at 80 cm and `TS_2_4_1` at 120 cm.
- **Heights and depths** go into the BADM files, not into the data file or the variable name. Additional information in the data file is lost on import.
- **Swiss FluxNet names** use positions and heights instead. See [Conventions](Conventions.md#variable-names). The Swiss FluxNet names are renamed for the upload.
- **Variables not in the code list** are rejected. For a new variable, the EFDC database staff are contacted first.

### Renaming before the upload

The EFDC accepts only its own variable codes, so all variables are renamed to the FLUXNET convention before the upload:

- **Code:** the variable code of the EFDC list, e.g. `FC`, `TA`, `SWC`, `P`.
- **Suffix:** the three numbers `_x1_x2_x3`. A Swiss FluxNet name such as `TA_T1_35_1` (position `T1`, 35 m) becomes e.g. `TA_1_1_1`. See [Conventions](Conventions.md#variable-names).
- **Units:** converted to the unit of the code, e.g. `PA` in kPa, `SWC` in %, `CH4` in ppb. The file itself has no units.
- **Same numbers every year:** a new upload overwrites the variable with the same code, so a variable keeps its code and numbers in all yearly files.
- **Positions in the BADM:** the height or depth for each number goes into the BADM files.
- **EddyPro output:** the flux variables are also renamed to the codes. The `*_fluxnet_*` file of EddyPro cannot be uploaded as it is.
- **diive notebooks:** `FormatEddyProFluxnetFileForUpload.ipynb` (fluxes) and `FormatMeteoForFluxnetUpload.ipynb` (meteo) prepare the files for the upload.

Source: [EFDC, data submission, general information](https://www.europe-fluxdata.eu/home/guidelines/how-to-submit-data/general-information); codes and units: [EFDC, variable codes](https://www.europe-fluxdata.eu/home/guidelines/how-to-submit-data/variables-codes); [diive notebooks](https://github.com/holukas/diive/tree/main/notebooks)

## Flux variables

All FLUXNET codes, with units and meanings: [Variable names](data/EddyPro_FLUXNET_Columns.qmd#fluxnet-codes).

| Variable | Unit | Description |
|---|---|---|
| `FC` | µmol CO~2~ m⁻² s⁻¹ | CO~2~ turbulent flux, without storage |
| `FC_SSITC_TEST` | – | quality flag of FC |
| `SC` | µmol CO~2~ m⁻² s⁻¹ | CO~2~ storage flux from a vertical profile; optional if the tower is shorter than 3 m |
| `CO2` | µmol CO~2~ mol⁻¹ | CO~2~ mole fraction in moist air |
| `LE` | W m⁻² | latent heat turbulent flux, without storage |
| `LE_SSITC_TEST` | – | quality flag of LE |
| `SLE` | W m⁻² | latent heat storage below the measurement height |
| `H2O` | mmol H~2~O mol⁻¹ | H~2~O mole fraction |
| `H` | W m⁻² | sensible heat turbulent flux, without storage |
| `H_SSITC_TEST` | – | quality flag of H |
| `SH` | W m⁻² | heat storage in the air below the measurement height |
| `USTAR` | m s⁻¹ | friction velocity |
| `WD` | ° | wind direction |
| `WS` | m s⁻¹ | horizontal wind speed |
| `FETCH_70` | m | fetch at which the cumulative footprint reaches 70 % |
| `FETCH_90` | m | fetch at which the cumulative footprint reaches 90 % |
| `FETCH_MAX` | m | fetch of the footprint maximum |
| `FN2O` | nmol N~2~O m⁻² s⁻¹ | N~2~O turbulent flux, without storage |
| `FN2O_SSITC_TEST` | – | quality flag of FN2O |
| `SN2O` | nmol N~2~O m⁻² s⁻¹ | N~2~O storage below the measurement height |
| `N2O` | nmol N~2~O mol⁻¹ | N~2~O mole fraction |
| `FCH4` | nmol CH~4~ m⁻² s⁻¹ | CH~4~ turbulent flux, without storage |
| `FCH4_SSITC_TEST` | – | quality flag of FCH4 |
| `SCH4` | nmol CH~4~ m⁻² s⁻¹ | CH~4~ storage below the measurement height |
| `CH4` | nmol CH~4~ mol⁻¹ | CH~4~ mole fraction |

- **N~2~O and CH~4~ mole fractions:** it is not clear whether wet or dry mole fractions are expected.

## Meteo variables

All FLUXNET codes, with units and meanings: [Variable names](data/EddyPro_FLUXNET_Columns.qmd#fluxnet-codes).

| Variable | Unit | Description |
|---|---|---|
| `G` | W m⁻² | ground heat flux, for the energy balance closure |
| `NETRAD` | W m⁻² | net radiation, for the energy balance closure |
| `SW_IN`, `SW_OUT` | W m⁻² | incoming and outgoing shortwave radiation |
| `LW_IN`, `LW_OUT` | W m⁻² | incoming and outgoing longwave radiation |
| `PPFD_IN`, `PPFD_OUT` | µmol photons m⁻² s⁻¹ | incoming and outgoing photosynthetic photon flux density |
| `TA` | °C | air temperature |
| `RH` | % | relative humidity, 0 to 100 |
| `PA` | kPa | atmospheric pressure |
| `P` | mm | precipitation total per 30 or 60 min |
| `SWC` | % | volumetric soil water content, 0 to 100 |
| `TS` | °C | soil temperature |

- **Energy balance closure:** `G` and `NETRAD`.
- **Potential incoming radiation:** not uploaded. The EFDC calculates it.
- **More variables** than listed here can be shared.

## Essential variables

The EFDC lists the variables that are essential for the processing:

- **Essential:** `FC`, `SC` (only if measured with a profile) or `CO2`, `SW_IN` or `PPFD_IN`, `TA`, `TS`, `USTAR` or `TAU`, `RH`.
- **Very important:** `H`, `LE`, `SWC` and precipitation.

Source: [EFDC, data submission, general information](https://www.europe-fluxdata.eu/home/guidelines/how-to-submit-data/general-information)

## Upload

- **Upload service:** files are accepted only through "Upload data" in the EFDC PI Area. Files sent by email are not considered.
- **Account:** the site PI adds collaborators in the PI Area. The collaborators then get their own login.
- **Data info:** a text field of the upload, for additional variables or the changes in a new version of the data.
- **One year per file:** a file covers at most one calendar year, e.g. 2021 from `TIMESTAMP_START` `202101010000` to `TIMESTAMP_END` `202201010000`. Shorter files within the year are possible.
- **Each yearly file** is uploaded separately, with some information about the data.
- **Separate files per variable group:** e.g. the fluxes first, additional meteo data later.
- **Corrections:** a new upload of a variable, e.g. corrected precipitation, replaces its earlier data. The new upload also creates a new version of the products. A file can hold only the corrected variable.
- **`-9999` also overwrites:** missing values in a new upload replace the old values of that variable.
- **Not immediate:** the EFDC imports the files later and checks the format, usually when a new FLUXNET dataset is prepared. The EFDC PI Area shows whether a file was imported.
- **Two categories:** continuous data, e.g. fluxes and meteo, as CSV or Excel files; BADM and metadata as Excel files.
- **Maps and photos** of the site can also be uploaded in the PI Area.

Source: [EFDC, data submission, general information](https://www.europe-fluxdata.eu/home/guidelines/how-to-submit-data/general-information)

## BADM files

BADM (biological, ancillary, disturbance and metadata) is the template format of FLUXNET, AmeriFlux and the EFDC.

- **Content:** information about the site, the instruments and the methods, and data measured at irregular intervals or at low time resolution, e.g. monthly.
- **Either format:** some data can be uploaded as continuous data or as BADM, e.g. data from automatic chambers. These data keep the BADM variable code.
- **Current templates:** the templates change over time, so the newest version is used (2026_1 in December 2026).
- **Entries** start in column D of the first sheet. Columns A to C and the first row are not filled in.
- **LIST variables** take only the choices on the second sheet.
- **Numbers** in the requested units, with no letters or symbols.
- **Submitter:** the name of the person who fills in the template.
- **Variable groups:** some variables are reported together. On the Explanations sheet, `p` marks the primary variable of a group and `r` a required qualifier, e.g. `FLUX_MEASUREMENTS_DATE_START` for `FLUX_MEASUREMENTS_VARIABLE`.
- **Common errors:** the EFDC gives a short BADM guide.

Source: [EFDC, data submission, general information](https://www.europe-fluxdata.eu/home/guidelines/how-to-submit-data/general-information)

Rules for the instrument information (`INSTOM`):

- **Serial number:** `INSTOM_SN` holds the serial number only. Model and notes go into `INSTOM_COMMENT`.
- **No serial number:** a unique text is made up instead, e.g. from the site and the variable.
- **First entry:** an instrument added for the first time starts with `Installation` in `INSTOM_TYPE`. Later entries can map variables.
- **Replaced or moved:** a `Removal` of the old instrument, then a new `Installation`. This rule also applies when an instrument changes its position or height.

Source: information from the EFDC database staff, by email.

## Processing at FLUXNET

- **Pipeline:** FLUXNET processes the data with the ONEFlux pipeline [@pastorello2020].
- **Columns:** the columns of the products are listed in [Variable names](data/EddyPro_FLUXNET_Columns.qmd#products).
- **Same columns:** the new FLUXNET and ICOS products have the same columns. In older products, the columns were not always the same.
