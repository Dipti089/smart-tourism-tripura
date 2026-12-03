# Smart Tourism Management System for Northeast India (Tripura prototype)

Major Project ECE2027G05, Techno College of Engineering Agartala.
Predict crowds, plan better, explore more, discover underrated places.

## 1. Software you need

| Software | Why | Required? |
|---|---|---|
| **Google Chrome / Edge / Firefox** | Opens the website | Yes |
| **VS Code** (code.visualstudio.com) | Editing the code | Recommended |
| **Live Server** (VS Code extension) | Runs the site with auto-refresh | Recommended |
| **Git + GitHub** | Version control, team work, showing your code | Recommended |
| **Figma** | Designing screens before coding (listed in your slides) | Optional |

An internet connection is needed for the map (OpenStreetMap), the QR code library and fonts. Everything else works offline.

## What is new in this version
- **Khowai district** with Baramura Eco Park, Chakmaghat Park, Montang Valley, Dumala Waterfall (Dumala coordinates/text are placeholders: fix them).
- **Location and Google Maps:** "Track my location" on each place page (live blue dot, distance, time), "Navigate in Google Maps" buttons, and "Use my location as start" on Plan a trip. Free OpenStreetMap map, no Google API key.
- **Optional fast-track pass** (Matabari for now): choose date and time; if crowded you get 3 options (fast-track pass / visit at a calmer time / nearby places first), otherwise "No pass needed". Free demo booking with a QR pass. Add more temples in `FAST_TRACK` at the bottom of `js/more_places.js`.
- **"It is so crowded now" pop-up** when you open or add a place that is crowded right now (turn on "Simulate festival weekend" to see it).
- **Hiking page** (`#/hiking`) with difficulty and district filters; edit `HIKES` in `js/more_places.js`.
- **Famous places in each district** on the Home page (tabs).
- **Many photos per place:** `images/<id>.jpg`, `<id>-2.jpg` ... `<id>-6.jpg`. Visitors can upload photos with feedback; the admin approves them on the Admin page. These are stored in the browser only (no server), so they are not shared between devices until a backend is added.
- **No machine learning.** Crowd prediction is rule-based.

## 2. Run the website

**Option A (easiest):** double-click `index.html`.

**Option B (best):** open this folder in VS Code, right-click `index.html`, choose **Open with Live Server**.

**Option C (Python, optional):** run `python -m http.server 8000` in this folder, then open http://localhost:8000.

Use Option B or C for **location tracking** and **photo upload**; browsers can block them on a double-clicked file.

The **home page slideshow** uses your photos automatically: every place that has a photo in `images/` becomes a slide (up to 8). With no photos it shows illustrations instead.


## Smart planning (what makes this project different)

On **Plan a trip** you choose a date, a time window and places (grouped by district). The planner then:

1. **Fills waiting time.** If a place you chose (for example Matabari) is expected to be crowded when you arrive, and will be calmer later, it adds a **nearby quiet place** (hidden gems first) to visit in between, then takes you back when the crowd is lower. These appear as green dashed "Suggested while you wait" cards. A filler is used only if it does not make you lose a place you chose.
2. **Suggests a calmer order.** If you tick "Visit in my order" and another order avoids crowds or fits more places, a banner offers **Use this order**.
3. **Suggests extra stops.** If time is left after your last place, it lists nearby places that are open and not crowded (for example Veeramma Kali Bari near Neermahal) with an **Add to plan** button.

Rules you can tune are at the top of `js/planner.js`: `CROWDED` (crowd % that counts as crowded), `MIN_GAP`, `MAX_FILLERS`, `FILLER_MAX_BACK`, `FILLER_MAX_DETOUR`, `EXTRA_MAX_TRAVEL`.

## Growing to all of Northeast India (Semester 8)

Places are grouped by the `district: "District (Area)"` text in `data.js` / `more_places.js`. The State selector is already on Explore and Plan. To add a state:
1. Add its places with a `state: "Assam"` line and `district: "Kamrup (Guwahati)"` style text.
2. In `js/app.js` add the state and its districts to `STATES`, and remove it from `COMING`.
3. Change `BASE` in `data.js` (the start point) or let the user choose a start city per state.

## 3. What is inside

```
index.html          page shell (loads everything)
css/style.css       all styling
js/data.js          the first 10 places: history, hours, coordinates, popularity  <- edit this
js/more_places.js   20 more places + HIKES and FAST_TRACK settings at the bottom       <- edit this too
js/crowd.js         crowd prediction formula + festival list                 <- edit this
js/planner.js       itinerary engine (order, time slots, travel time)
js/app.js           pages: home, explore, place, plan, pass, trips, feedback, admin
js/features.js      location, fast-track pass, hiking, district tabs, photos
images/             put place photos here
```

Pages: Home (photo slideshow, explore by district), Explore (grouped by district + map + filters), Place detail (history, hourly crowd chart, best time), Plan a trip, Digital pass (QR), My trips, Feedback form, Admin (live crowd, alerts, feedback insights, CSV export).

Demo tip: tick **Simulate festival weekend** (top right), then generate a plan and open the Admin page. Crowds rise, the planner reacts, and the admin gets alerts that redirect visitors to hidden gems.

## 4. Things you should do before submitting

1. **Check the data in `js/data.js`.** Opening hours, entry fees and coordinates are sample values. Verify them with Tripura Tourism or on site, and rewrite the history text in your own words with references.
2. **Add photos (no code needed).** Save a photo in the `images` folder named exactly like the place id, for example `images/neermahal.jpg`. It replaces the illustration on the cards and shows as a big photo on the place page. `.jpeg`, `.png` and `.webp` also work. Place ids: ujjayanta, neermahal, unakoti, tripura-sundari, sepahijala, jampui, dumboor, pilak, devtamura, boxanagar. For a different file name, add `photo: "images/yourfile.jpg"` to that place in `data.js`. Use your own photos or free-licence ones (Wikimedia Commons) and credit them in your report.
3. **Check `js/more_places.js`.** Lines marked `// VERIFY` are my guesses (timings, coordinates). Seven places could not be verified and are listed at the bottom of that file for you to fill in. Add more places by copying one block. Set `underrated: true` for hidden gems.
4. **Be honest about the data.** Crowd numbers are simulated. Say in your report that real visitor data was not available and that the crowd prediction is a rule-based engine (popularity x time of day x weekend x season x festival), with machine learning as future scope.

## 6. Next step: add a real backend (FastAPI + database)

Right now data is saved in the browser (localStorage), so passes and feedback only exist on one device. To make it a full system:

1. `pip install fastapi uvicorn` and create `main.py` with endpoints: `GET /places`, `GET /predict?place=&date=&hour=`, `POST /itinerary`, `POST /pass`, `POST /feedback`.
2. Store places, passes and feedback in MySQL or MongoDB.
3. Later (future scope): replace the rule-based `predictCrowd()` with a model trained on real visitor counts.
4. In `js/app.js`, replace the `store` helper and `predictCrowd()` calls with `fetch()` calls to your API.
5. Keep the feedback ("crowd lower / as predicted / higher") to check and tune the crowd rules.

## 7. Known limits of this prototype

- Travel time is estimated from straight-line distance (x1.4, 35 km/h), not live road data. Use Google Maps or OpenRouteService for real routing.
- 30 places so far; the planner tries every order for up to 7 places per trip.
- The pass is not verified by a server, and feedback can be given at any time (a real system would allow it only after the trip date).
- Live crowd on the Admin page is simulated. Real input would come from sensors, cameras or ticket counts.
