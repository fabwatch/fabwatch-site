# FabWatch — Satellite Intelligence for Semiconductor Fabs & AI Data Centers

FabWatch tracks site change at **24 semiconductor fabs** and **9 AI data centers** using public satellite imagery. It shows land clearing, new buildings and expansion, and checks every large change against before/after images.

**Website:** [https://fabwatch.co.kr](https://fabwatch.co.kr)

## What This Repository Is

The source of the FabWatch website: a home page plus Monitoring, Reports, Pricing and About pages, in English, Korean and Japanese. The monitoring page includes a public demo built on sample data.

## What FabWatch Measures

FabWatch publishes a monthly **site change index** for each fab. It is built from radar, a built-up index and vegetation inside the fab boundary, compared with the same months a year earlier.

FabWatch does not report production volume or utilization. Night light, heat and NO2 are shown as reference signals only; they have not been validated as production indicators.

## Satellite Sources

| Source | Provider | Used for |
|---|---|---|
| Sentinel-1 SAR | ESA Copernicus | New structures and construction |
| Sentinel-2 optical | ESA Copernicus | Built-up and vegetation change, before/after images |
| Landsat thermal infrared | NASA / USGS | Reference signal |
| VIIRS night light | NASA | Reference signal |
| Sentinel-5P NO2 | ESA Copernicus | Regional reference signal |

## Coverage

- **Regions:** South Korea, Taiwan, China, USA, Japan, EU, Singapore
- **AI data centers:** 9 sites in the USA

## Building the Site

Page text lives in `_src/parts/*.html`, styles in `assets/site.css`, behavior in `assets/site.js`.

```
python -I _src/build.py
```

This writes `index.html` and the `monitoring/`, `reports/`, `pricing/` and `about/` pages. The site is static and is served by GitHub Pages.

## License

All rights reserved.

---
*Operated by ATS Inc. · contact@fabwatch.co.kr*
