---
title: "Eddy covariance basics"
---

::: {.callout-note title="Summary"}
This page explains the basic terms of eddy covariance for readers who are new to flux data. It covers the flux itself, the corrections, the units of the gas signal, the footprint, the energy fluxes and the carbon fluxes. The other pages of this guide describe how each step is done.
:::

## The flux {#flux}

- **Eddies:** turbulent eddies move air up and down. They carry gases, heat and water vapour between the surface and the air.
- **Covariance:** the flux is the covariance of the vertical wind `w` and the scalar `c`, e.g. the CO~2~ concentration, over an averaging period: F = mean(w′c′). `w′` and `c′` are the deviations from their means [@aubinet2012].
- **Fast measurements:** a sonic anemometer measures the wind and a gas analyzer measures the concentration, 20 times per second (20 Hz). The fast sampling captures the small eddies.
- **Averaging period:** 30 min. The period is long enough to include the large eddies. It is short enough that the conditions stay approximately constant.
- **Units:** CO~2~ fluxes in µmol m⁻² s⁻¹, N~2~O and CH~4~ fluxes in nmol m⁻² s⁻¹, LE and H in W m⁻². The signs are in [Conventions](Conventions.md#signs).

## Corrections {#corrections}

The raw covariance needs corrections before it is a flux. EddyPro applies them in the [L1 run](L1.md), in this order:

1. **Raw data tests:** spikes, values out of range and drop-outs in the 20 Hz data [@vickers1997].
2. **Time lag:** the gas signal arrives later than the wind signal, e.g. because of an inlet tube. The lag is removed before the covariance is calculated. See [L0](L0.md).
3. **Coordinate rotation:** the sonic anemometer is never exactly level. The rotation aligns the coordinates with the mean wind, so that the mean vertical wind is zero [@wilczak2001].
4. **Detrending:** the means are removed from the time series. Block averaging removes one mean per averaging period.
5. **Spectral corrections:** the measuring system cannot see the smallest and the largest eddies. The corrections add the lost part of the flux. The spectral correction factor (SCF) gives its size [@moncrieff2004; @fratini2012].
6. **Density corrections (WPL):** heat and water vapour change the density of the air. Without a correction, these changes appear as a false gas flux [@webb1980].
7. **Quality tests:** the flux is checked for steady conditions and developed turbulence (SSITC) [@foken1996; @mauder2004].

## Units of the gas signal {#gas-units}

- **Molar density:** moles of gas per volume of air, e.g. mmol m⁻³. Open-path IRGAs measure molar density. The density corrections (WPL) are needed.
- **Mole fraction:** moles of gas per mole of air. A wet mole fraction includes the water vapour in the air. A dry mole fraction does not.
- **Mixing ratio:** the same as the dry mole fraction. Closed-path analyzers that record mixing ratios need no density correction. See [L1](L1.md).

## Footprint {#footprint}

- **Source area:** the flux comes from an area upwind of the tower, the footprint. The footprint is not the area below the tower.
- **Size:** the footprint changes with the measurement height, the wind speed and direction, the stability of the air and the surface roughness. At night, with stable air, the footprint is usually larger.
- **Models:** EddyPro calculates the footprint after Kljun et al. [@kljun2004]. The newer model of Kljun et al. [@kljun2015] gives a footprint map.
- **Fetch:** the distance upwind that contributes a given share of the flux, e.g. `FETCH_70` for 70 %. See [Sharing with FLUXNET](Sharing_FLUXNET.md).
- **Use:** the footprint shows which field a flux comes from. This matters when fields with different management are near the tower. See [Management data](Management_Data.md).

## Low turbulence and storage {#turbulence}

- **USTAR:** the friction velocity u\*, calculated from the momentum flux [@stull1988]: u\* = (mean(u′w′)² + mean(v′w′)²)^1/4^. USTAR is a measure of the mechanical turbulence. At low USTAR, mostly on calm nights, the turbulent mixing is weak. Part of the exchange then goes by advection, e.g. by drainage flows, and the eddy covariance system does not measure it. The measured flux, even with the storage term, then underestimates the real exchange [@aubinet2012; @papale2006]. These records are flagged. See [L3.3](L3.3.md).
- **Storage term:** the gas that collects in the air below the sensor. It is added to the flux. A vertical profile of concentrations gives the best storage term. Without a profile, a one-point storage term from the concentration at the sensor height is used. See [L3.1](L3.1.md).

## Energy fluxes and evapotranspiration {#energy}

- **Sensible heat flux H:** the covariance of the vertical wind and the air temperature. The sonic anemometer measures the temperature too.
- **Latent heat flux LE:** the covariance of the vertical wind and the water vapour, times the latent heat of vaporization λ.
- **Evapotranspiration ET:** ET = LE / λ. 1 kg of water per m² is 1 mm. ET per 30-min record in mm = LE × 1800 s / λ, with λ in J kg⁻¹.
- **λ in diive:** λ depends on the air temperature TA. [diive](scripts/diive.md) calculates λ = (2.501 − 0.00237 × TA) × 10⁶ J kg⁻¹, with TA in °C [@stull1988]. At 20 °C, λ is 2.45 × 10⁶ J kg⁻¹. [diive](scripts/diive.md) gives ET in mm h⁻¹: ET = LE / λ × 3600 s. The [diive](scripts/diive.md) code follows the R package bigleaf [@knauer2018].
- **Energy balance:** the available energy, net radiation minus the ground heat flux, should equal H + LE. At most sites, H + LE is smaller. This difference is the energy balance gap [@aubinet2012].
- **In the flux product:** LE and H are not corrected for the energy balance gap. See [differences to ONEFlux](Processing_Levels.md#oneflux).

## Carbon fluxes {#carbon}

- **NEE:** net ecosystem exchange, the measured net CO~2~ flux between the ecosystem and the air, after the storage correction.
- **GPP:** gross primary production, the CO~2~ uptake by photosynthesis.
- **RECO:** ecosystem respiration, the CO~2~ release by plants and soil.
- **Relation:** NEE = RECO − GPP. GPP and RECO are not measured. They are model results of the [partitioning](L4.2.md) of NEE.
- **Carbon balance:** NEE is not the full carbon balance of a site. Carbon that leaves or enters the site in other ways, e.g. with harvest, grazing or manure, is not in NEE. See [Management data](Management_Data.md).

## Further reading {#reading}

- **Textbook:** Aubinet et al., Eddy Covariance: A Practical Guide to Measurement and Data Analysis [@aubinet2012].
- **Handbook:** the Springer Handbook of Atmospheric Measurements [@foken2021].
- **Processing standard of ICOS:** Sabbatini et al. [@sabbatini2018].
- **FLUXNET processing:** Pastorello et al. [@pastorello2020].
- **Post-processing in R:** Wutzler et al. [@wutzler2018].
- **Footprint:** Kljun et al. [@kljun2015].
