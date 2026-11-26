# Master Key — Product Specification & Asset Verification Checklist

Cross-check audit between Master Key Catalogue individual product pages (Pages 2–14) and Technical Specification Tables (Pages 15–16).

## Models Already Verified Across Both Sources (`specificationStatus: "verified"`)
- [x] **Sachin 160** (`sachin-160`): 160 L tank, 20" fan, 1350 RPM, 25 kg, 830×600×1510 mm, 3-side Honeycomb 7090, Works on Inverter.
- [x] **Kapil 150** (`kapil-150`): 150 L tank, 21" fan, 1350 RPM, 22 kg, 685×685×1550 mm, 4-side Honeycomb 7090, Works on Inverter.
- [x] **Bumrah 200** (`bumrah-200`): 200 L tank, 28" fan, 1150 RPM, 39 kg, 1030×630×1800 mm, High Efficiency Honeycomb 7090, Inverter not listed.

## Models Requiring Physical / Factory Verification (`specificationStatus: "pending-verification"`)

### Tank Capacity Discrepancies (Product Sheet vs. Pages 15–16 Table)
- [ ] **Sunny 35** (`sunny-35`): Page 2 advertises **30 Litres**; Page 15 table lists **15 Litres**. (Note: model number 35 differs from both.)
- [ ] **Yuvi 50** (`yuvi-50`): Page 3 advertises **50 Litres**; Page 15 table lists **37 Litres**.
- [ ] **Yuvi 70** (`yuvi-70`): Page 4 advertises **70 Litres**; Page 15 table lists **60 Litres**. Also verify physical height vs. Yuvi 50 (Page 15 prints `480X340X1019` for both).
- [ ] **Veeru 75** (`veeru-75`): Page 5 advertises **75 Litres**; Page 15 table lists **60 Litres**. Also confirm height (`600X430X110` on Page 15 appears to be a typo for `1100` mm).
- [ ] **Mahi 105** (`mahi-105`): Page 6 advertises **105 Litres**; Page 15 table lists **80 Litres**.
- [ ] **Virat 130** (`virat-130`): Page 7 advertises **130 Litres**; Page 15 table lists **120 Litres**.
- [ ] **Keptancool 105** (`keptancool-105`): Page 8 advertises **105 Litres**; Page 15 table lists **80 Litres**. Confirm preferred spelling (`Keptancool 105` vs `KEPTAN COOL`).
- [ ] **Suryavanshi 150** (`suryavanshi-150`): Page 9 advertises **150 Litres**; Page 15 table lists **110 Litres**. (Page 9 headline omits an `A` as `SURYVANSHI 150`, whereas decal & table spell `SURYAVANSHI 150`.)
- [ ] **Rohit 160** (`rohit-160`): Page 10 advertises **160 Litres** & **20" Fan**; Page 16 table lists **110 Litres** & **21" Fan**.

### Dimensions, Weight & Branding Visual Verification
- [ ] **Hardik 200** (`hardik-200`):
  - Page 16 table lists **18 kg** and **600×430×1275 mm** (identical to Mahi 105 / Keptancool 105 and inconsistent with a 200 L / 28" cooler). Measure actual unit before publishing weight/dimensions.
  - **Product Image Hold:** The black cooler photograph on Page 14 of the source PDF displays **Mango** branding in the center of the fan grille (`imageVerified: false` in `src/data/products.js`). Supply confirmed Master Key Hardik 200 photography before enabling the product image.

## General Business Data Pending Verification
- [ ] Confirm official telephone number, WhatsApp number, support email address, and showroom opening hours in `src/config/business.js` / `.env`.
- [ ] Confirm written warranty period and service terms before publishing warranty duration claims.
