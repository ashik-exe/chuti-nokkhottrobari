# Research Notes — Chuti Nokkhottobari Resort
**Project:** Prospective Client Redesign & Digital Transformation Demo  
**Reference Website:** `https://chutinokkhottrobari.com/` (live WordPress installation)  
**Date of Research:** November 1, 2026  
**Author:** Antigravity Design & Engineering Pair  

---

## 1. Executive Summary & Brand Identity

Chuti Nokkhottobari Resort (historically branded as *Nokkhottrobari Resort & Conference Center*) is one of the most distinctive boutique nature and eco-resorts in Bangladesh. Located in Chinashukhania village, Rajabari Bazar, Sreepur Upazila, Gazipur (near Rajendrapur), the resort was conceived, designed, and founded by renowned Bangladeshi architect, film director, and actor **Tauquir Ahmed** alongside acclaimed actress, playwright, and artist **Bipasha Hayat**.

The property's architectural thesis is an "introvert sanctuary" — creating a serene, secluded natural haven buffered from urban chaos by lush gazipur sal-forest greenery, water bodies, and water-perched wooden bungalows connected by timber boardwalks. 

In recent years, the resort has been operated in partnership or affiliation with the "Chuti" hospitality group (becoming *Chuti Nokkhottobari*), merging the creative artistic legacy of Nokkhottrobari with organized resort management.

---

## 2. Review of the Existing Website (`chutinokkhottrobari.com`)

An in-depth technical and content audit of the live WordPress installation revealed the following page-by-page structure:

### A. Homepage (`/`)
- **Structure:** Uses an older multipurpose WordPress theme (GoodLayers / Master Slider / Elementor legacy hybrid).
- **Hero:** Contains a slider with low-contrast overlay and generic booking widget.
- **Content:** Highlights room cards (Deluxe Cottage, Premium Suite, Couple Regular, Family Suite), an embed for video tours, and recent news snippets.
- **Issues:** The booking date picker has non-functional inputs with no live inventory connection; typography lacks hierarchy; no mobile touch optimization.

### B. About Us (`/about-us/` & `/about-nokkhottrobari-resort/`)
- **Verified Content:** Explains the design philosophy: *"Nokkhottrobari is an introvert concept designed by Tauquir Ahmed – Architect, Actor and Filmmaker, and his wife Bipasha Hayat – Actor, Playwright and Painter."*
- **Visuals:** Features an authentic photograph of Tauquir Ahmed and Bipasha Hayat with their children at the resort (`taukirnfamily.jpg`).
- **Shortcomings:** Terse text, unformatted paragraphs, no storytelling around the architectural craft or natural conservation.

### C. Accommodation Pages
1. **Hotel Complex (`/hotel-complex/`):**
   - *Couple Regular:* 1 King/Double Bed, 2 Persons, Lake View, 113.85 sq ft.
   - *Deluxe Couple:* 1 Queen Bed, 2 Persons, City/Garden View, 80 sqm.
   - *Twin Regular:* 2 Single Beds, 2 Persons, Lake View, 70 sqm.
2. **Water Bungalow (`/water-bungalow/`):**
   - Iconic wooden cottages constructed directly over the tranquil water body with private decks.
   - *Deluxe Cottage:* 1 Queen Bed, 2 Persons (1 extra bed allowed for 1,500 BDT surcharge), 168 sq ft, breakfast & pool included.
   - *Premium Suite:* 2 Bedrooms, 4 Persons, Lake View, 168 sq ft each room.
   - *Family Suite:* 2 Bedrooms, 2 Bathrooms, 4 Persons, Lake View, Room service, airport pickup options.
3. **Family Bungalow (`/family-bungalow/`):**
   - Standalone multi-room private residential bungalow for extended families and corporate retreats.
4. **Conference Center (`/conference-center/`):**
   - Large air-conditioned Conference Hall (rated at BDT 30,000 / shift in older listing), featuring an integrated Library, Private Screening / Movie Theater, and Kids Recreation Zone.

### D. Packages & Experiences
1. **Day Out (`/day-out/`):**
   - Minimum group: 10 adults.
   - Includes: Morning snacks or breakfast, Full set lunch, Evening snacks, Boating (5 boats), Swimming pool access, Outdoor field access, Refreshment room (1 room per 10 adults from 12:00 PM).
   - Menu Options documented: Chinese menu (BDT 2,700/head), Indian menu (BDT 2,500/head), Bengali menu (BDT 2,200/head). *(Note: Historic pricing; must be verified with management for current rates).*
2. **Night Stay (`/night-stay/`):**
   - Historic package rates listed: Hotel building couple package (BDT 6,999), Water Bungalow couple package (BDT 8,999).
   - Terms: Check-in 02:00 PM, Check-out 12:00 PM (or 12 PM / 11 AM depending on category). 50% advance required.
3. **Recreations & Activities (`/recreations/` & `/activities/`):**
   - *Swimming Pool:* Fitted with American Hayward pumps & filtration, ornamental fountain spouts, and attached jacuzzi.
   - *Lake & Water:* 5 row boats for tranquil boating on the internal lake; angling / sport fishing.
   - *Indoor Games:* Professional Billiards / Pool table, Table Tennis, Foosball.
   - *Cultural Legacy:* Historic Film & TV Shooting Sets styled in heritage architectural eras (frequently used in Bangladeshi dramas and cinema).
   - *Children:* Dedicated Kids Play Zone.

### E. Gallery (`/gallery/`)
- Powered by a legacy Photo Gallery plugin (`bwg`) containing 45 cataloged images across 4 pagination steps.
- Images include authentic room interiors, swimming pool events, waterside dining pavilions, reception lounge, and lush greenery.

### F. Contact Us (`/contact-us/`)
- **Resort Address:** Village: Chinashukhania, P.O. & Union: Razabari (Rajabari) Bazar, P.S.: Sreepur, District: Gazipur, Bangladesh.
- **Corporate Head Office:** House #268 (2nd Floor), Road #19, New DOHS, Mohakhali, Dhaka - 1206.
- **Landline:** +880-2-9835173
- **Mobile Hotlines:** 01772224281, 01772224282, 01771799410, 01977356165
- **Official Email:** `sales@nokkhottrobari.com`
- **Hours:** 10:00 AM – 6:00 PM daily (Reservations up to 10:00 PM).

---

## 3. UX Audit: Existing Problems & Redesign Opportunities

| Area | Existing Problem | Modern UX Redesign Solution |
| :--- | :--- | :--- |
| **First Impression** | Low-resolution slider, cluttered demo banners, generic WordPress styling. | Cinematic, editorial full-width hero showcasing authentic water cottages (`hero-water-cottages-opt.jpg`) with refined typography. |
| **Language & Locale** | English-only with occasional awkward phrasing; no native Bengali support despite being a core Bengali cultural haven. | Seamless bilingual English / Bengali language switcher with authentic cultural vocabulary (*জলকুটির*, *নিভৃত নিসর্গ*). |
| **Accommodation** | Fragmented across sub-pages with repetitive tabular layouts and no visual comparison. | Unified editorial room presentation with tabbed category filters, transparent specifications, authentic interior photos, and contextual enquiry triggers. |
| **Booking Journey** | Fake date picker dropdowns that submit nowhere or cause confusion. | Polished interactive Availability Enquiry Drawer & Modal with real-time room calculation, date selection, guest counters, and instant WhatsApp / Phone direct contact fallback. |
| **Photography** | Hidden behind paginated thumbnail clicks with slow loading and lack of responsive sizing. | Asymmetrical editorial lightbox gallery with category tags (Landscape, Water Cottages, Hotel Rooms, Dining, Recreation), keyboard nav, and high-efficiency responsive images. |
| **Trust & Clarity** | Outdated prices without date markers; leftover WordPress demo pages indexed. | Clear separation between confirmed rates and price caveats; prominently stated enquiry policies; removal of all demo noise. |

---

## 4. Design Direction: "Editorial Luxury & Bengali Hospitality"

- **Color Palette:**
  - Deep Forest (`#183B2C`): Grounded natural baseline representing lush Gazipur foliage.
  - Pine Green (`#315C46`): Accents, borders, and tactile state transitions.
  - Warm Ivory (`#F7F5EF`): Primary canvas background evoking unbleached paper and quiet luxury.
  - Sand (`#DCCFB9`): Secondary surface tones and dividers.
  - Muted Gold (`#B69A66`): Editorial highlights and premium badges.
  - Charcoal (`#242923`): High-legibility body typography.
  - Soft Grey (`#777D75`): Secondary metadata and caption styling.
- **Typography Scale:**
  - Display English: *Cormorant Garamond* (warm, literary, architectural).
  - Body English: *Manrope* (clean, rhythmic, legible).
  - Display Bengali: *Noto Serif Bengali* (dignified, cultural).
  - Body Bengali: *Hind Siliguri* (clear, natural spacing).
