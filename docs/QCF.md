---
title: "QCF: overall quality flag"
---

::: {.callout-note title="Summary"}
The QCF combines the flags of single quality tests into one overall flag per record: `0` best, `1` OK, `2` bad. The same logic applies to flux and meteo data. L3.4 builds the final QCF of the fluxes.
:::

- **Same logic everywhere:** for flux and meteo data. Only the single tests differ.
- **One QCF per variable:** e.g. per flux, and for fluxes also per USTAR scenario.

## Test flags

Each single test gives a flag: `0` passed, `1` moderate quality, `2` failed.

- **Hard flag:** a flag of `2`. One hard flag makes the record bad, whatever the other tests give.
- **Soft flag:** a flag of `1`. A record with one to three soft flags and no hard flag is still OK. The limit of three soft flags is a rule of [diive](scripts/diive.md), not taken from a publication.
- **Tests:** some tests give only `0` or `2`, so they set only hard flags. Other tests can also give `1`, e.g. the SSITC test.
- **Missing test flag:** a test without a flag for a record adds no flag to that record.

## Calculation

The QCF counts the hard flags and the soft flags of each record:

| Flags of the record | QCF |
|---|---|
| no flag of `1` or `2` | `0` |
| one to three flags of `1`, no flag of `2` | `1` |
| four or more flags of `1` | `2` |
| one or more flags of `2` | `2` |

- **Example:** three flags of `1` give QCF `1`. Four flags of `1` give QCF `2`.
- **Sums in the output:** [diive](scripts/diive.md) writes the sum of the soft flags (`SUM_..._SOFTFLAGS`, equal to their number), the sum of the hard flags (`SUM_..._HARDFLAGS`, two times their number) and the sum of both (`SUM_..._FLAGS`).
- **Day and night** can change QCF `1` to `2`. See [day and night](#day-and-night).

## Values

| QCF | Quality | Meaning | Use |
|---|---|---|---|
| `0` | best | no test gave `1` or `2` | use |
| `1` | OK | no test gave `2`, one to three tests gave `1` | use, unless the day or night setting rejects it |
| `2` | bad | at least one test gave `2`, or four or more tests gave `1`, or rejected by the day or night setting | always reject |

: {tbl-colwidths="[10,12,43,35]"}

## Day and night {#day-and-night}

- **Two settings:** `daytime_accept_qcf_below` and `nighttime_accept_qcf_below`. A record with a QCF equal to or above the setting gets QCF `2`.
- **Values:** `2` keeps QCF `0` and `1`. `1` keeps QCF `0` only.
- **The QCF changes:** with the setting `1`, a record with QCF `1` gets QCF `2`. The QCF column shows this, not only the filtered variable.
- **Night:** potential radiation `SW_IN_POT` below 20 W m⁻². Other steps use other definitions, see [day and night](Conventions.md#day-and-night). The chain calculates `SW_IN_POT` from the site coordinates and writes the flag `NIGHTTIME` (`1` night, `0` day).
- **No day and night:** without a radiation column, the two settings do not apply. Only QCF `2` is rejected.
- **Values in diive:**

| Where | Day | Night |
|---|---|---|
| notebook `FluxPostProcessingChain.ipynb` | `2` | `2` |
| function `init_flux_data` of the flux chain, default | `1` | `1` |
| class `FlagQCF` and the meteo screening, default | `2` | `2` |

- **Flux products:** `2` by day and `2` by night, as in the notebook. Records with QCF `0` and `1` are kept, by day and by night. A flux product with other values states them.

## Where the QCF is built

| Step | QCF from | Used for |
|---|---|---|
| [Meteo screening](Meteo_Screening.md) | the outlier tests of the meteo data | removing records with QCF `2` before the resampling |
| [L2](L2.md) | the L2 flags | a temporary filter, so that the outlier tests in [L3.2](L3.2.md) run on data that passed L2 |
| [L3.3](L3.3.md) | the flags of L2 and L3.2 | the USTAR threshold detection, on nighttime NEE with QCF `0` |
| [L3.4](#l3.4) | the flags of L2, L3.2 and L3.3 | the final QCF: gap-filling and all later steps use the filtered fluxes |

## L3.4 · Overall quality flag QCF {#l3.4}

L3.4 combines all flags of the fluxes into the final overall quality flag QCF.

- **Box:** L3.4 in the [flux post-processing chain](Processing_Levels.md#chain) (13).
- **Input:** the test flags from [L2](L2.md), [L3.2](L3.2.md) and [L3.3](L3.3.md).
- **One QCF per flux**, and per USTAR scenario.
- **Next step:** [L4.1](L4.1.md).

## Results

- **Filtered variable:** the variable without the records with QCF `2`. The [day and night](#day-and-night) settings decide whether records with QCF `1` stay. The gap-filling in [L4.1](L4.1.md) uses the filtered fluxes.
- **Highest-quality variable:** only records with QCF `0`, e.g. to find sensible limits for the outlier tests, or to train a gap-filling model.
- **Report:** [diive](scripts/diive.md) applies the test flags one after the other and reports how many records each flag rejects. The report shows which tests remove most data, and which flags remove nothing, e.g. an empty flag.

## Names in diive

For fluxes, e.g. for NEE and the USTAR scenario `CUT_50`:

| Variable | Name |
|---|---|
| QCF | `FLAG_L3.3_CUT_50_NEE_L3.1_QCF` |
| Filtered NEE | `NEE_L3.1_L3.3_CUT_50_QCF` |
| Highest-quality NEE | `NEE_L3.1_L3.3_CUT_50_QCF0` |

`NEE_L3.1` is the storage-corrected NEE from [L3.1](L3.1.md). The names carry `L3.3`, the last level with test flags.

Source: diive code, class `FlagQCF` (`diive/preprocessing/qaqc/qcf.py`) and function `init_flux_data` (`diive/flux/postprocessingchain/levels/_init.py`); [diive notebook `FluxPostProcessingChain.ipynb`](https://github.com/holukas/diive/blob/indev/notebooks/FluxPostProcessingChain.ipynb)
