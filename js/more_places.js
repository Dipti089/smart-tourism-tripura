/* ==========================================================
   MORE PLACES (loaded after data.js, adds to the PLACES list)
   Facts come from Tripura Tourism, Tripura Govt., District portals,
   Wikipedia and news reports. Lines marked  // VERIFY  are my best
   guess: check them yourself before submitting.

   HOW TO FIX COORDINATES: open Google Maps, search the place,
   right-click the pin, click the two numbers (they copy), paste:
   first number = lat, second number = lng.
   art: picture used when there is no photo
        (palace, lakepalace, rock, temple, forest, hills, lake, stupa,
         bridge, science)
   ========================================================== */

PLACES.push(
  /* ---------------- AGARTALA ---------------- */
  {
    id: "jagannath-temple", name: "Jagannath Temple, Agartala", district: "West Tripura (Agartala)",
    category: "Religious", art: "temple", lat: 23.8420, lng: 91.2810, underrated: false, // lat/lng VERIFY
    popularity: 0.6, peakHour: 9, spread: 3, open: "06:00", close: "20:00", duration: 45,
    fee: "Free entry", bestSeason: "All year; Rath Yatra in June",
    tagline: "A temple of Jagannath, Balabhadra and Subhadra in the heart of Agartala.",
    history: "The temple is dedicated to Lord Jagannath, his brother Balabhadra and his sister Subhadra. It blends Hindu and Arabic styles of architecture: the walls carry carvings from Hindu mythology, and the main shrine has a pyramid-shaped roof topped with a golden pinnacle. The Rath Yatra festival is celebrated here every June.",
    highlights: ["Carvings from Hindu mythology on the walls", "Rath Yatra festival in June", "Peaceful morning and evening prayers", "Close to Ujjayanta Palace"],
    howToReach: "Inside Agartala city; reachable by auto or taxi from the railway station and airport.",
    tips: "Visit early morning for a calm darshan. Avoid Rath Yatra day if you dislike crowds."
  },
  {
    id: "heritage-park", name: "Tripura Heritage Park", district: "West Tripura (Agartala)",
    category: "Heritage", art: "palace", lat: 23.8450, lng: 91.2750, underrated: false, // lat/lng VERIFY
    popularity: 0.55, peakHour: 16, spread: 3, open: "06:00", close: "18:00", duration: 90, // VERIFY hours
    fee: "Check locally", bestSeason: "October to March",
    tagline: "All of Tripura's heritage in one 12-acre park.",
    history: "Heritage Park is a 12-acre park in Agartala that combines Tripura's cultural heritage with natural greenery. A 'Mini Tripura' area has small replicas of Unakoti sculptures, Neermahal and Ujjayanta Palace, and there is also a Tripura Sundari temple. The park displays stone relics from Pilak, Mahamuni and Chandrapur, and has a natural forest, stone statues, earthen pottery and wood carvings. A medicinal plant area sits at its highest point.",
    highlights: ["Mini replicas of Unakoti, Neermahal and Ujjayanta Palace", "Stone relics from Pilak, Mahamuni and Chandrapur", "Medicinal plant garden", "Good first stop to preview the whole state"],
    howToReach: "In Agartala city; auto or taxi from the railway station.",
    tips: "A good place to plan which real destinations you want to visit. Opening hours differ by day, so check before going."
  },
  {
    id: "science-city", name: "Agartala Science City", district: "West Tripura (Agartala)",
    category: "Leisure", art: "science", lat: 23.8400, lng: 91.2700, underrated: false, // lat/lng VERIFY
    popularity: 0.6, peakHour: 13, spread: 3, open: "10:00", close: "17:00", duration: 120, // VERIFY hours
    fee: "Ticket (check locally)", bestSeason: "All year (indoor, good on rainy days)",
    tagline: "Tripura's first Science City, with galleries to learn by doing.",
    history: "Agartala Science City was opened in January 2023 as the first Science City of Tripura. It is meant to make science easy and fun for students and families through exhibits and galleries. Funding for a science park and planetarium has also been announced by the state.",
    highlights: ["Hands-on science galleries", "Good for students and families", "Indoor, so useful on rainy days"],
    howToReach: "In Agartala; check the exact location on Google Maps.",
    tips: "Check the day's timings and any closed days before you go."
  },
  {
    id: "rabindra-kanan", name: "Rabindra Kanan", district: "West Tripura (Agartala)",
    category: "Leisure", art: "forest", lat: 23.8520, lng: 91.2760, underrated: false, // lat/lng VERIFY
    popularity: 0.4, peakHour: 16.5, spread: 2.5, open: "06:00", close: "18:00", duration: 60, // VERIFY hours
    fee: "Check locally", bestSeason: "October to March",
    tagline: "A quiet public garden named after Rabindranath Tagore.",
    history: "Rabindra Kanan is a public garden on the southern side of the Kunjaban Palace garden in northern Agartala. It was opened to the public from the palace grounds and named after Rabindranath Tagore, who had a close bond with the Tripura royal family. It makes a pleasant stop with Malancha Niwas and Kunjaban Palace nearby.",
    highlights: ["Green walking paths", "Connection with Tagore and the royal family", "Close to Malancha Niwas and Venuban Vihar"],
    howToReach: "North Agartala near Kunjaban; short auto ride from the city centre.",
    tips: "Evenings are pleasant. Combine with Malancha Niwas."
  },
  {
    id: "malancha-niwas", name: "Malancha Niwas", district: "West Tripura (Agartala)",
    category: "Heritage", art: "palace", lat: 23.8530, lng: 91.2755, underrated: true, // lat/lng VERIFY
    popularity: 0.2, peakHour: 11, spread: 3, open: "10:00", close: "17:00", duration: 45, // VERIFY hours
    fee: "Check locally", bestSeason: "October to March",
    tagline: "The bungalow on a hillock where Tagore stayed in 1919.",
    history: "Malancha Niwas is a bungalow beside Kunjaban Palace on a hillock in Agartala. It began as a simple hut where Rabindranath Tagore stayed in 1919, and was later rebuilt in brick and concrete under this name. Its quiet setting and link to Tagore make it a small but meaningful stop for visitors interested in literature and history.",
    highlights: ["Link with Rabindranath Tagore's 1919 stay", "Hillock setting near Kunjaban Palace", "Rarely crowded"],
    howToReach: "North Agartala near Kunjaban Palace.",
    tips: "Check whether the interior is open to visitors; combine with Rabindra Kanan."
  },
  {
    id: "chaturdasha", name: "Chaturdasha Devata Temple (14 Gods and Goddesses)", district: "West Tripura (Old Agartala)",
    category: "Religious", art: "temple", lat: 23.8878, lng: 91.3233, underrated: false, // lat/lng VERIFY
    popularity: 0.45, peakHour: 10.5, spread: 3, open: "06:00", close: "18:00", duration: 60, // VERIFY hours
    fee: "Free entry", bestSeason: "All year; Kharchi Puja in July",
    tagline: "The temple of the fourteen deities, famous for the Kharchi festival.",
    history: "The Fourteen Gods and Goddesses Temple stands in Old Agartala, about 14 km from the present city. It is linked to the time when Maharaja Krishna Manikya moved the capital from Udaipur to Old Agartala. Every July the Kharchi festival is held here and draws thousands of pilgrims.",
    highlights: ["Home of the fourteen deities of Tripura", "Kharchi Puja in July", "Old Agartala, the earlier royal capital"],
    howToReach: "About 14 km from Agartala city by road; auto and taxi available.",
    tips: "Expect very large crowds in the Kharchi week. Go on a normal weekday for a quiet visit."
  },

  /* ---------------- GOMATI / UDAIPUR ---------------- */
  {
    id: "tepania", name: "Tepania Eco Park", district: "Gomati (near Udaipur)",
    category: "Nature", art: "forest", lat: 23.5500, lng: 91.4900, underrated: true, // lat/lng VERIFY
    popularity: 0.3, peakHour: 11.5, spread: 3, open: "09:00", close: "16:30", duration: 120, // VERIFY hours
    fee: "Entry ticket (check locally)", bestSeason: "October to March",
    tagline: "Orchid house, cactus house, tree house and a wooden hanging bridge.",
    history: "Tepania Eco Park lies inside the Radha Kishorepur Reserve Forest, about 5 km from Udaipur. It was set up in 1995 and later upgraded, and covers about 155 hectares. The park has an orchid house with around 225 species (including orchids native to Tripura), a cactus house with about 250 samples from across India, a medicinal garden, a wooden hanging bridge, a watch tower and a tree house for overnight stays.",
    highlights: ["Orchid house with about 225 species", "Cactus house", "Wooden hanging bridge and watch tower", "Tree house stay"],
    howToReach: "About 47 km from Agartala and 5 km from Udaipur. Combine with Tripura Sundari Temple and Gunabati Temples.",
    tips: "Good for a half-day trip on the way to Udaipur. Wear comfortable shoes."
  },
  {
    id: "gunabati", name: "Gunabati Group of Temples", district: "Gomati (Udaipur)",
    category: "Heritage", art: "temple", lat: 23.5400, lng: 91.4780, underrated: true, // lat/lng VERIFY
    popularity: 0.15, peakHour: 11, spread: 3, open: "08:00", close: "17:00", duration: 45, // VERIFY hours
    fee: "Free or nominal (check locally)", bestSeason: "October to March",
    tagline: "17th century temples built in the name of a Tripura queen.",
    history: "The main temple of the Gunabati group was built in 1668 CE in the name of Maharani Gunabati, wife of Maharaja Govinda Manikya. Two other temples stand beside it with a similar look, but their history is not yet known. The temples have a circular, pitcher-shaped core chamber with a large vestibule topped by a lotus-like crown, in the style of other old Tripura temples. They are looked after as protected monuments.",
    highlights: ["Temple of 1668 CE", "Distinctive circular, pitcher-shaped sanctum", "Quiet site, rarely crowded", "Near Udaipur's lakes"],
    howToReach: "In Udaipur, Gomati district, about 55 km from Agartala. Taxi or local transport from Udaipur town.",
    tips: "Combine with Tripura Sundari Temple, Tepania Eco Park and Udaipur's lakes in one day."
  },

  /* ---------------- SEPAHIJALA ---------------- */
  {
    id: "clouded-leopard-np", name: "Clouded Leopard National Park", district: "Sepahijala (Bishalgarh)",
    category: "Nature", art: "forest", lat: 23.6682, lng: 91.3225, underrated: false,
    popularity: 0.5, peakHour: 11, spread: 3, open: "09:00", close: "16:30", duration: 90, // VERIFY hours
    fee: "Included with Sepahijala entry (check locally)", bestSeason: "November to March",
    tagline: "A national park inside Sepahijala, set up to protect the clouded leopard.",
    history: "Clouded Leopard National Park was established in 2007 and covers 5.08 sq km inside the Sepahijala Wildlife Sanctuary, about 28 km from Agartala. It is home to four species of primates, including Phayre's langur, and is part of a forest area known for its biodiversity. The wider Sepahijala complex also offers boating on the lake, a botanical garden and a toy train ride.",
    highlights: ["Clouded leopard conservation area", "Four primate species including Phayre's langur", "Lake boating and toy train in the wider Sepahijala complex"],
    howToReach: "About 28 km from Agartala near Bishalgarh; buses and taxis available.",
    tips: "Easy to combine with Sepahijala Wildlife Sanctuary, Neermahal and Kasba Kali Bari."
  },
  {
    id: "kasba-kali-bari", name: "Kasba Kali Bari (Kasbeswari Temple)", district: "Sepahijala (Kamalasagar)",
    category: "Religious", art: "temple", lat: 23.7402, lng: 91.1598, underrated: true,
    popularity: 0.35, peakHour: 10.5, spread: 3, open: "06:00", close: "18:00", duration: 60, // VERIFY hours
    fee: "Free entry", bestSeason: "October to March",
    tagline: "A 15th century Kali temple on a hillock above Kamalasagar lake.",
    history: "The Kasba Kali Bari temple, also called Kasbeswari Kali, stands on a hillock overlooking the Kamalasagar lake in Kasba, about 27 km from Agartala, right beside the Bangladesh border. It was built in the late 15th century by Maharaja Dhanya Manikya, who ruled from 1490 to 1520, and the nearby lake was dug by the same ruler. The temple was rebuilt in the 17th century. Its main idol is a 15th century sandstone sculpture of the goddess Dasabhuja Durga (Mahishasuramardini) that is worshipped as Kali, with a Shivalinga at its feet.",
    highlights: ["Hilltop temple with lake view", "15th century sandstone idol", "Kamalasagar lake", "Quiet except at festival times"],
    howToReach: "About 27 km from Agartala via Kamalasagar; taxi recommended.",
    tips: "Border area, so carry photo ID. Festival days are crowded."
  },

  {
    id: "veeramma-kali-bari", name: "Shree Veeramma Kali Bari", district: "Sepahijala (Melaghar)",
    category: "Religious", art: "temple", lat: 23.5040, lng: 91.3010, underrated: true, // lat/lng VERIFY
    popularity: 0.15, peakHour: 10, spread: 3, open: "06:00", close: "19:00", duration: 30, // VERIFY hours
    fee: "Free entry", bestSeason: "All year",
    tagline: "A small Kali temple in Melaghar, a short ride from Neermahal.",
    history: "Veeramma Kali Bari is a Kali temple in Melaghar town, close to Neermahal and Rudrasagar Lake. It is a quiet place of worship that most visitors to Neermahal miss. TODO (project team): add the temple's history, who built it and its festivals after checking a reliable local source.",
    highlights: ["Quiet local temple", "Very close to Neermahal's boat ghat", "Easy add-on to a Neermahal visit"],
    howToReach: "In Melaghar town, a few minutes from the Neermahal ghat; auto or on foot.",
    tips: "Visit before or after the Neermahal boat ride. Dress modestly."
  },
  /* ---------------- SOUTH TRIPURA ---------------- */
  {
    id: "kalapania", name: "Kalapania Nature Park", district: "South Tripura (near Jolaibari)",
    category: "Nature", art: "lake", lat: 23.2200, lng: 91.5700, underrated: true, // lat/lng VERIFY
    popularity: 0.15, peakHour: 11, spread: 3, open: "09:00", close: "16:30", duration: 120, // VERIFY hours
    fee: "Check locally", bestSeason: "November to February",
    tagline: "A forest park with a lake, boating and stays built over the water.",
    history: "Kalapania Nature Park was set up in 2004 on about 21 hectares of former barren land that was turned into forest. It has a lake with boating, a nature interpretation centre and two over-the-lake 'Tanghar' stays, named Mog and Reang after local communities. It is about 7 km from Jolaibari and 21 km from Sabroom, and about 116 km from Agartala. Pilak Tourist Lodge at Jolaibari is the nearest listed stay.",
    highlights: ["Boating on the lake", "Nature interpretation centre", "Stay in a Tanghar over the water", "Near Pilak archaeological site"],
    howToReach: "About 116 km from Agartala, 7 km from Jolaibari. Taxi recommended.",
    tips: "Combine with Pilak. Book stays in advance through Tripura Tourism."
  },
  {
    id: "maitri-setu", name: "Maitri Setu (Indo-Bangladesh Maitri Bridge)", district: "South Tripura (Sabroom)",
    category: "Leisure", art: "bridge", lat: 22.9975, lng: 91.7237, underrated: true,
    popularity: 0.3, peakHour: 11, spread: 3, open: "09:00", close: "16:00", duration: 60, // VERIFY hours
    fee: "Free to view; entry beyond the checkpoint needs valid documents", bestSeason: "October to March",
    tagline: "The bridge across the Feni river that links Tripura with Bangladesh.",
    history: "Maitri Setu was inaugurated on 9 March 2021 over the Feni river at Sabroom, the southernmost town of Tripura. The bridge connects Sabroom with Ramgarh in Bangladesh and gives landlocked Northeast India a shorter route to the port of Chittagong. The structure is about 150 m long, and the full bridge with its approaches is about 1.9 km. It is both a trade route and an interesting border sight.",
    highlights: ["Bridge over the Feni river", "Border view at Sabroom", "Trade link to Chittagong port", "Near Daityeswari Kali Temple and Ludhua Tea Estate"],
    howToReach: "Sabroom is about 130 km from Agartala. Taxi or bus to Sabroom.",
    tips: "It is a border area with security rules. Carry photo ID and follow instructions at the checkpoint."
  },
  {
    id: "ludhua-tea", name: "Ludhua Tea Estate", district: "South Tripura (Sabroom)",
    category: "Nature", art: "hills", lat: 23.0200, lng: 91.6900, underrated: true, // lat/lng VERIFY
    popularity: 0.1, peakHour: 10, spread: 3, open: "08:00", close: "16:00", duration: 90, // VERIFY hours
    fee: "Check locally", bestSeason: "October to March",
    tagline: "Green tea slopes at Sabroom, planned to become an eco-tourism park.",
    history: "Ludhua Tea Estate in Sabroom, South Tripura, covers about 22 acres and produces black and green tea. Its organic tea has found buyers in overseas markets. In 2025 the Tripura government announced a plan to turn the estate into a full eco-tourism park, with boating, a cafeteria, a ropeway over the slopes, footbridges, log huts and a medicinal herb plantation. The project report was reported to be near final, so check what is open when you visit.",
    highlights: ["Rolling tea slopes", "Organic tea from Tripura", "Planned eco-tourism facilities", "Near Maitri Setu"],
    howToReach: "Sabroom, South Tripura, about 130 km from Agartala. Check access locally.",
    tips: "Ask the estate office about visiting rules. Facilities mentioned in news reports were planned and may not be built yet."
  },
  {
    id: "island-eco-park", name: "Is-Land Eco Park", district: "South Tripura (Sabroom sub-division)",
    category: "Nature", art: "lake", lat: 23.0500, lng: 91.7000, underrated: true, // lat/lng VERIFY
    popularity: 0.15, peakHour: 11, spread: 3, open: "08:00", close: "17:00", duration: 90,
    fee: "Check locally", bestSeason: "October to March",
    tagline: "A border-side eco park next to the Lilagar tea garden.",
    history: "Is-Land Eco Park is in the Smallkhil area of the Sabroom sub-division of South Tripura. It lies close to the international border, next to the Lilagar tea garden, and part of its appeal is this border setting. The park is open from 8 AM to 5 PM and is closed on Fridays.",
    highlights: ["Border-side setting", "Next to Lilagar tea garden", "Calm and rarely crowded"],
    howToReach: "By road via Chotakhil or Sabroom; Garjee is the nearest railway station listed.",
    tips: "Closed on Fridays. Carry photo ID because it is near the border."
  },
  {
    id: "daityeswari", name: "Daityeswari Kali Temple", district: "South Tripura (Sabroom)",
    category: "Religious", art: "temple", lat: 22.9990, lng: 91.7170, underrated: true, // lat/lng VERIFY
    popularity: 0.2, peakHour: 10, spread: 3, open: "06:00", close: "19:00", duration: 45, // VERIFY hours
    fee: "Free entry", bestSeason: "October to March; Diwali fair",
    tagline: "A century-old Kali temple in the heart of Sabroom.",
    history: "The Daityeswari Kali Temple stands in the very heart of Sabroom and has carried the town's traditions for more than 100 years. Maa Daityeswari Kali is worshipped daily, and the temple is lit up with lights on Diwali. A four-day Diwali fair has been held here, in 2024 from 30 October to 2 November, with cultural programmes and stalls.",
    highlights: ["Over 100 years of tradition", "Diwali lighting and fair", "Easy stop with Maitri Setu"],
    howToReach: "In Sabroom town, about 130 km from Agartala.",
    tips: "Combine with Maitri Setu and Ludhua Tea Estate in one Sabroom day."
  },

  /* ---------------- KHOWAI ---------------- */
  {
    id: "baramura-eco-park", name: "Baramura Eco Park (Hathai Kotor)", district: "Khowai (Baramura Hills)",
    category: "Nature", art: "forest", lat: 23.8000, lng: 91.5200, underrated: true, // lat/lng VERIFY
    popularity: 0.25, peakHour: 10.5, spread: 3, open: "08:00", close: "16:00", duration: 120, // VERIFY hours
    fee: "Check locally", bestSeason: "October to March",
    tagline: "Forest, stream and hornbills on the Baramura (Hathai Kotor) hills, beside NH 8.",
    history: "Baramura Eco Park lies in the Baramura Hill Range, now also called Hathai Kotor, which means 'big mountains' in Kokborok. The park is on National Highway 8, the Agartala to Guwahati road, about 38 km from Khowai and about 46 km from Agartala airport. The hills are known for the great hornbill, and a Hornbill Festival is held here. Several rivers, including the Saidra and Sumli, start in this range. Tripura Tourism describes the eco park as having dense forest, a flowing stream, marked trekking trails with viewpoints, bird watching with over 150 species reported, and camping.",
    highlights: ["Great hornbill and over 150 bird species", "Trekking trails and viewpoints", "Forest stream", "Camping (check rules first)"],
    howToReach: "On NH 8. Regular buses between Agartala, Khowai and Guwahati stop at the park. Teliamura railway station is 11 km away and Jirania station 20 km away.",
    tips: "Go early for birds. Ask Tripura Tourism about camping and entry rules before you go."
  },
  {
    id: "chakmaghat", name: "Chakmaghat Park", district: "Khowai (Teliamura)",
    category: "Nature", art: "forest", lat: 23.7800, lng: 91.7200, underrated: true, // lat/lng VERIFY
    popularity: 0.2, peakHour: 11, spread: 3, open: "08:00", close: "17:00", duration: 60, // VERIFY hours
    fee: "Check locally", bestSeason: "October to March",
    tagline: "A forest park with a stream in the Atharamura hills, beside NH 8.",
    history: "Chakmaghat Park lies in the Atharamura Hill Range, about 43 km from Khowai town and about 59 km from Agartala airport. National Highway 8, the road from Agartala to Shillong and Guwahati, winds through the range. The park is surrounded by green forest with a stream running through it, and the Chakmaghat Barrage is nearby. Buses between Agartala, Khowai and Guwahati stop here, and Teliamura is the nearest town.",
    highlights: ["Forest and stream setting", "Chakmaghat Barrage nearby", "Easy stop on the Agartala to Guwahati highway"],
    howToReach: "On NH 8 near Teliamura. Mungiakami railway station is 11 km away and Teliamura station 19 km away. Auto rickshaws run to Teliamura.",
    tips: "A good stop if you are travelling by road towards Assam. Combine with Montang Valley or Baramura Eco Park."
  },
  {
    id: "montang-valley", name: "Montang Valley", district: "Khowai (Teliamura)",
    category: "Nature", art: "hills", lat: 23.8167, lng: 91.8167, underrated: true,
    popularity: 0.3, peakHour: 8, spread: 3, open: "06:00", close: "17:00", duration: 180, // VERIFY hours
    fee: "Free (homestay charges apply)", bestSeason: "Winter, and early mornings for clouds", // VERIFY season
    tagline: "The 'Mountain of Peace' in the Atharamura hills, famous for floating clouds.",
    history: "Montang Valley is a village and tourist spot in the Atharamura Hills of the Teliamura subdivision, Khowai district, about 80 km from Agartala and about 30 km from NH 8 near Teliamura. It is known for its floating clouds and scenic beauty, and is also called the 'Mountain of Peace'. It became popular through social media and is now a favourite with nature lovers and backpackers. A traditional tribal house (Tong ghar) has been built for visitors, and roads built under the PM Gram Sadak Yojana connect it to NH 8.",
    highlights: ["Clouds drifting below the hilltops", "Sunrise and sunset views", "Traditional Tong ghar", "Good for walks and short hikes"],
    howToReach: "About 80 km from Agartala. Take NH 8 to Teliamura, then about 30 km by road into the hills. Taxi or private vehicle recommended.",
    tips: "Go early in the morning for the clouds. Carry water and food, and check road conditions after rain."
  },
  {
    id: "dumala-waterfall", name: "Dumala Waterfall", district: "Khowai (Khowai)", // district and lat/lng VERIFY
    category: "Nature", art: "forest", lat: 23.8974, lng: 91.6372, underrated: true, // FILL exact lat/lng from Google Maps (this is Khowai town, only a placeholder)
    popularity: 0.1, peakHour: 11, spread: 3, open: "08:00", close: "16:00", duration: 90, // VERIFY hours
    fee: "Free", bestSeason: "Monsoon and just after (more water)", // VERIFY
    tagline: "A hidden waterfall in dense forest, with rainbows in the spray.",
    history: "Dumala Waterfall is described as a hidden treasure of Tripura: water falls from a height into a calm pool, and sunlight on the spray makes rainbows. The surroundings are dense forest with trails for hikes and nature walks, and many birds. It is a peaceful spot for relaxing, away from crowds. TODO (project team): add the exact location, height and route after checking with local sources.",
    highlights: ["Waterfall with rainbows in the spray", "Forest trails for short hikes", "Bird watching", "Very quiet"],
    howToReach: "Ask locally for the latest route. TODO: add directions from Khowai town.",
    tips: "Wear shoes with good grip, rocks can be slippery. Go with a local guide if you are new to the area."
  },
  
  /* ---------- DHALAI ---------- */
  { id: "laldinga-viewpoint", name: "Laldinga Village View Point", district: "Dhalai (Laldinga)", category: "Nature", lat: 23.92, lng: 91.85, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 9, spread: 3, open: "06:00", close: "17:00", duration: 90, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A quiet hill-village viewpoint in Dhalai.",
    history: "Laldinga is a small hill village in Dhalai district, the district known for its forested hills and tribal communities. The viewpoint gives a wide look over the surrounding hills and valleys and is little known to tourists, so it stays quiet. TODO (project team): I could not find a reliable source for the exact history or location. Ask the local tourism office or villagers and add it here.",
    highlights: ["Hill and valley views", "Village life", "Sunrise views", "Very few visitors"], howToReach: "Dhalai district headquarters is Ambassa. TODO: add the exact route from Ambassa after checking locally.", tips: "Go in the morning for clear views." },
  { id: "longtarai-viewpoint", name: "Longtarai Viewpoint", district: "Dhalai (Longtharai Valley)", category: "Nature", lat: 23.90, lng: 91.90, underrated: true, // VERIFY coordinates
    popularity: 0.15, peakHour: 9, spread: 3, open: "06:00", close: "17:00", duration: 90, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A viewpoint in the Longtarai hill range, linked to a Shiva legend.",
    history: "Longtharai (also written Longtarai) is a hill range and a subdivision (Longtharai Valley) of Dhalai district. In the Kok-Borok language Longtharai is a name of Lord Shiva, and the name also means 'deep valley'. According to the local myth, the hill is named after Shiva, who is said to have rested here on his way back from Kailash. The Longtharai Mandir (Shiva temple) is one of the best-known tourist spots in Dhalai. TODO (project team): add the exact location of the viewpoint.",
    highlights: ["Hill range with a Shiva legend", "Longtharai Mandir nearby", "Valley views", "Forest scenery"], howToReach: "In Longtharai Valley subdivision, Dhalai. TODO: add route from Ambassa after checking locally.", tips: "Carry water and start early. Combine with the Longtharai Mandir." },
  { id: "surma-dongur-waterfall", name: "Surma Dongur Tuisoi Waterfall", district: "Dhalai (Ambassa)", category: "Nature", lat: 23.93, lng: 91.88, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 10, spread: 3, open: "07:00", close: "16:00", duration: 180, fee: "Free", bestSeason: "Monsoon and just after", // VERIFY
    tagline: "A forest waterfall reached on foot. 'Tuisoi' means a stream or small waterfall in Kok-Borok.",
    history: "This is a remote forest waterfall in Dhalai district, known mostly to local people and trekkers. TODO (project team): I could not find a reliable written source for its history, height or exact route. Ask the Dhalai tourism office or a local guide and add the details here.",
    highlights: ["Waterfall", "Forest trek", "Very quiet"], howToReach: "TODO: add where the trek starts and the distance on foot.", tips: "Take a local guide. Rocks are slippery." },
  { id: "dalucherra", name: "Dalucherra", district: "Dhalai (Kamalpur)", category: "Nature", lat: 24.18, lng: 91.83, underrated: true, // VERIFY coordinates (Kamalpur area)
    popularity: 0.1, peakHour: 10, spread: 3, open: "07:00", close: "17:00", duration: 90, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A calm village and nature spot near Kamalpur.",
    history: "Dalucherra (also written Daluchhera) is a village area in the Kamalpur region of Dhalai district. TODO (project team): I could not find what the tourist attraction here is. Say what it is known for (a stream, a view, a village) after asking locally.",
    highlights: ["Village scenery", "Nature walks", "Near Kamalpur and its Kamaleswari Mandir"], howToReach: "Near Kamalpur, about 35 km from Ambassa and about 122 km from Agartala (Kamalpur distances). TODO: add the exact route.", tips: "Combine with Kamaleswari Mandir in Kamalpur." },

  /* ---------- NORTH TRIPURA ---------- */
  { id: "sakhan-sunset-point", name: "Sakhan Sunset View Point", district: "North Tripura (Sakhan)", category: "Nature", lat: 24.00, lng: 92.27, underrated: true, // VERIFY coordinates
    popularity: 0.15, peakHour: 16.5, spread: 2, open: "09:00", close: "18:30", duration: 90, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "Watch the sun set over the hills of North Tripura.",
    history: "Sakhan is a hill village in North Tripura, in the hills near the Mizoram border, where the open ridge gives a clear western sky for sunsets. TODO (project team): I could not confirm Sakhan's history or the exact viewpoint spot. Add them after checking with North Tripura tourism.",
    highlights: ["Sunset views", "Photography", "Cool hill weather"], howToReach: "TODO: add directions from Dharmanagar.", tips: "Reach before 4:30 PM to catch the sunset, and plan your return before dark." },
  { id: "sabual-viewpoint", name: "Sabual View Point", district: "North Tripura (Jampui Hills)", category: "Nature", lat: 23.83, lng: 92.26, underrated: true, // VERIFY coordinates
    popularity: 0.15, peakHour: 8, spread: 2.5, open: "06:00", close: "17:00", duration: 90, fee: "Free", bestSeason: "October to February", // VERIFY
    tagline: "A high Mizo hill village in the Jampui range, near Tripura's highest peak.",
    history: "Sabual is a village in North Tripura, about 85 km from Dharmanagar and at roughly 1,000 m above sea level. It is one of the ten Mizo villages of the Jampui Hills. About 1,500 people live here, mostly Mizo (Lushai) with some Reang and Tripuri families, and the main language is Mizo. People live by shifting cultivation and gardening. The Mizo spring festival Chapchar Kut is celebrated in March. The peak Thaidawr (Betlingchhip), the highest point of Tripura, is about 5 km away.",
    highlights: ["Highest hill village area of Tripura", "Mizo culture and Chapchar Kut festival", "Thaidawr peak about 5 km away", "Cool weather"], howToReach: "About 85 km from Dharmanagar by road into the Jampui Hills. TODO: add the exact bus or taxi details.", tips: "Respect village customs and ask before photographing people. Carry a jacket." },
  { id: "betlingchhip", name: "Mt. Betlingchhip (Thaidawr)", district: "North Tripura (Jampui Hills)", category: "Nature", lat: 23.8097, lng: 92.2608, underrated: true,
    popularity: 0.2, peakHour: 8, spread: 2.5, open: "05:30", close: "16:00", duration: 240, fee: "Free", bestSeason: "October to February", // VERIFY
    tagline: "The highest peak of Tripura, at about 930 m.",
    history: "Betlingchhip is the highest peak of the Jampui Hills and of Tripura, at about 930 m (3,050 ft). It is part of the Lushai Hills in North Tripura. It is also known by other names, including Thaidawr, Betalongchhip and Balinchhip. The easiest route to the top is a hike or scramble, and the surroundings have good scenery. The Tripura government has spoken of developing the peak for tourism. TODO (project team): add trail details after checking with local guides.",
    highlights: ["Highest point of Tripura", "Hill hike with views", "Close to Sabual village (about 5 km)", "Cool weather"], howToReach: "Reached from Sabual village in the Jampui Hills. TODO: add the route from Dharmanagar and Agartala.", tips: "Start early, carry water, and go with a local guide." },
  { id: "rowa-wildlife-sanctuary", name: "Rowa Wildlife Sanctuary", district: "North Tripura (Panisagar)", category: "Nature", lat: 24.2833, lng: 92.1667, underrated: true,
    popularity: 0.2, peakHour: 10, spread: 3, open: "08:00", close: "16:00", duration: 150, fee: "Entry ticket (check locally)", bestSeason: "November to March", // VERIFY
    tagline: "A small forest sanctuary rich in birds, near Panisagar.",
    history: "Rowa Wildlife Sanctuary was declared a protected area in 1988 and covers about 0.86 sq km, which makes it one of the smaller sanctuaries of Tripura. It lies in North Tripura near the town of Panisagar. The forest is a mix of deciduous, semi-evergreen and moist deciduous secondary forest with patches of bamboo. Animals include barking deer, wild boar, pig-tailed macaque, crab-eating mongoose, Indian porcupine and the Indian rock python. Birds include barbets, bulbuls, cuckoos, drongos, owls, parakeets, sunbirds and woodpeckers.",
    highlights: ["Birdwatching", "Barking deer and pig-tailed macaque", "Forest walks", "Small and quiet"], howToReach: "Near Panisagar town in North Tripura. TODO: add route from Dharmanagar and Agartala.", tips: "Early morning is best for birds. Wear dull-coloured clothes and keep quiet." },

  /* ---------- WEST TRIPURA ---------- */
  { id: "lembucherra-tea-garden", name: "Lembucherra Tea Garden", district: "West Tripura (Lembucherra)", category: "Leisure", lat: 23.79, lng: 91.30, underrated: true, // VERIFY coordinates
    popularity: 0.25, peakHour: 10, spread: 3, open: "08:00", close: "17:00", duration: 90, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "Green tea rows close to Agartala.",
    history: "Tripura grows tea in its low hills, and tea gardens are an important local industry. Lembucherra, in West Tripura close to Agartala, is one of the tea-growing areas. ",
    highlights: ["Tea garden walk", "Photography", "Close to Agartala"], howToReach: "TODO: add directions from Agartala (road distance and bus or taxi).", tips: "Tea gardens are working areas, so ask permission before entering." },

  /* ---------- KHOWAI (Dumala is already added, see note) ---------- */
  { id: "atharamura-waterfall", name: "Atharamura Waterfall", district: "Khowai (Atharamura)", category: "Nature", lat: 24.00, lng: 91.65, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 10, spread: 3, open: "07:00", close: "16:00", duration: 120, fee: "Free", bestSeason: "Monsoon and just after", // VERIFY
    tagline: "A waterfall in the forested Atharamura hill range.",
    history: "The Atharamura range is a chain of forested hills in Tripura (the name is often explained as 'eighteen hills'). The waterfall lies in these hills. ",
    highlights: ["Waterfall", "Hill range views", "Forest scenery"], howToReach: "TODO: add directions from Khowai town.", tips: "Rocks are slippery, wear shoes with grip. Take a local guide." },

  /* ---------- SOUTH TRIPURA ---------- */
  { id: "dashori-waterfall", name: "Dashori Waterfall", district: "South Tripura (Belonia)", category: "Nature", lat: 23.25, lng: 91.45, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 10, spread: 3, open: "07:00", close: "16:00", duration: 150, fee: "Free", bestSeason: "October to March (strongest flow in monsoon, but may be hard to reach)", // VERIFY
    tagline: "A waterfall near Belonia in South Tripura.",
    history: "Dashori Waterfall is a natural waterfall near Belonia in South Tripura. It flows strongest in the monsoon (July to September), though heavy rain can make it hard to reach, so the months from October to March are safer for visiting. TODO (project team): add the exact route and any local legend after checking with South Tripura tourism or a guide.",
    highlights: ["Waterfall", "Forest surroundings", "Quiet"], howToReach: "Near Belonia, roughly 100 km from Agartala by road. TODO: add the exact route.", tips: "Avoid heavy-rain days and take a local guide." },
  { id: "trishna-wildlife-sanctuary", name: "Trishna Wildlife Sanctuary", district: "South Tripura (Trishna)", category: "Nature", lat: 23.4217, lng: 91.3131, underrated: true, // VERIFY coordinates
    popularity: 0.2, peakHour: 10, spread: 3, open: "08:00", close: "16:00", duration: 150, fee: "Entry ticket (check locally)", bestSeason: "November to March", // VERIFY
    tagline: "A large forest sanctuary with gaur, gibbons and langurs.",
    history: "Trishna Wildlife Sanctuary was declared a protected area in 1988 and covers about 195 sq km in South Tripura, with Udaipur as the nearest town. Its deciduous and semi-evergreen forests shelter the gaur (Indian bison), hoolock gibbon, golden langur and capped langur. Birds include the pheasant-tailed jacana, white-breasted kingfisher, black drongo and tailorbird.",
    highlights: ["Gaur (Indian bison)", "Hoolock gibbon and langurs", "Birdwatching", "Large forest area"], howToReach: "Nearest town is Udaipur. TODO: add the gate location and permit details from the forest office.", tips: "Go in the morning, keep quiet, and check entry rules with the forest department." },

  /* ---------- GOMATI ---------- */
  { id: "budum-budum-waterfall", name: "Budum Budum Tiyari Waterfall", district: "Gomati (Udaipur)", category: "Nature", lat: 23.53, lng: 91.48, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 10, spread: 3, open: "07:00", close: "16:00", duration: 120, fee: "Free", bestSeason: "Monsoon and just after", // VERIFY
    tagline: "A hidden waterfall in Gomati district.",
    history: "Budum Budum Tiyari is a scenic natural waterfall and picnic spot tucked inside a rocky gorge in the Gomati district of Tripura. Cascading roughly 30 feet into a deep, natural pool surrounded by lush forest, it is a popular local getaway for nature walks, photography, and summer cooling off.",
    highlights: ["Waterfall", "Quiet nature"], howToReach: "TODO: add directions from Udaipur.", tips: "Rocks are slippery after rain. Go with a local guide." },

  /* ---------- UNAKOTI ---------- */
  { id: "shilchhara-waterfall", name: "Shilchhara Buddha Waterfall (Pecharthal)", district: "Unakoti (Kailashahar)", category: "Nature", lat: 24.33, lng: 92.00, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 10, spread: 3, open: "07:00", close: "16:00", duration: 120, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A rare waterfall and cave together, almost undiscovered.",
    history: "Shilchhara Falls, also called Pecharthal Falls, lies in a reserve forest near Unakoti and is about 171 km from Agartala. It combines a natural waterfall with a cave, which is a rare combination, and it has very few visitors. The walk goes through forest, over a stream on a simple log bridge, and past jhum (shifting cultivation) fields. ",
    highlights: ["Waterfall with a cave", "Forest walk", "Almost no crowds", "Free entry and photography"], howToReach: "Nearest railway station is Dharmanagar, then cab or bus. The road is often in poor condition, so the last stretch is a walk uphill from the main road.", tips: "There is no shop nearby, so carry water and snacks."
  },
  


);
PLACES.push(
  /* ---------- SOUTH TRIPURA ---------- */
  { id: "srinagar-border-haat", name: "Srinagar Border Haat", district: "South Tripura (Sabroom)", category: "Leisure", lat: 23.08, lng: 91.70, underrated: true, // VERIFY coordinates
    popularity: 0.2, peakHour: 11, spread: 2.5, open: "09:00", close: "15:00", duration: 90, fee: "Free", bestSeason: "October to March", // VERIFY hours and market day
    tagline: "A border market where Indian and Bangladeshi traders sell side by side.",
    about: "Srinagar Border Haat is at Poangbari in Sabroom sub-division and is reached from Belonia via Hrishyamukh. It is the oldest border haat established in Tripura. Visit on a market day to see Indian and Bangladeshi traders selling their goods side by side. TODO: add the market day(s) after checking locally.",
    highlights: ["Oldest border haat in Tripura", "Indian and Bangladeshi traders", "Local products"], howToReach: "From Belonia via Hrishyamukh to Poangbari, Sabroom sub-division.", tips: "Go on a market day. Carry your ID card." },
  { id: "manubankul", name: "Manubankul and Mahamuni Pagoda", district: "South Tripura (Sabroom)", category: "Religious", lat: 23.10, lng: 91.62, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 10, spread: 3, open: "07:00", close: "17:00", duration: 60, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A small Buddhist village with a pagoda, on a scenic drive from Udaipur.",
    about: "Manubankul is a village in Sabroom sub-division that is home to a Buddhist shrine, the Mahamuni Pagoda. The drive in from Udaipur is scenic. It is a small Buddhist community village rather than a busy tourist stop, so expect calm and quiet.",
    highlights: ["Mahamuni Pagoda", "Buddhist community village", "Scenic drive from Udaipur"], howToReach: "By road from Udaipur through Sabroom sub-division.", tips: "Dress modestly and respect the shrine and villagers." },
  { id: "hrishyamukh", name: "Hrishyamukh (Rishyamukh)", district: "South Tripura (Hrishyamukh)", category: "Heritage", lat: 23.35, lng: 91.52, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 10, spread: 3, open: "08:00", close: "17:00", duration: 60, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A quiet village near Pilak where two bronze Buddha statues were found.",
    about: "Hrishyamukh is a village near Pilak where two bronze Buddha statues were found. Most visitors stop at Pilak and miss this village. It is also on the road to Srinagar Border Haat, so you can combine the two.",
    highlights: ["Bronze Buddha statues found here", "Near Pilak", "On the road to Srinagar Border Haat"], howToReach: "Near Pilak, on the Belonia road towards Srinagar.", tips: "Visit together with Pilak and the Srinagar Border Haat." },
  { id: "bardosh-eco-park", name: "Bardosh Eco-Park", district: "South Tripura (Sabroom)", category: "Nature", lat: 23.05, lng: 91.68, underrated: true, // VERIFY coordinates and district
    popularity: 0.08, peakHour: 11, spread: 3, open: "09:00", close: "17:00", duration: 90, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A rarely visited eco-park, listed among the district's attractions.",
    about: "Bardosh Eco-Park is listed by the district among its attractions, along with the Butterfly Park and Island Park. It gets very little coverage online, so it is among the least-visited places in the district. TODO: confirm the exact location and facilities locally.",
    highlights: ["Eco-park", "Very quiet", "Near Island Park"], howToReach: "TODO: add directions after checking locally.", tips: "Call or ask locally before going, as information is limited." },

  /* ---------- NORTH TRIPURA ---------- */
  { id: "durbin-tilla", name: "Durbin Tilla Tourist Spot", district: "North Tripura (Pyarachera)", category: "Nature", lat: 24.28, lng: 92.12, underrated: true, // VERIFY coordinates
    popularity: 0.12, peakHour: 11, spread: 3, open: "08:00", close: "17:00", duration: 90, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A hilltop viewpoint inside a tea estate, good for a winter picnic.",
    about: "Durbin Tilla is set inside the Pyarechera Tea Estate. This hilltop viewpoint offers quiet surroundings, wide views and a relaxed spot for a winter picnic.",
    highlights: ["Hilltop viewpoint", "Tea estate surroundings", "Winter picnic spot"], howToReach: "Inside Pyarechera Tea Estate, North Tripura. TODO: add directions from Dharmanagar.", tips: "Best in winter. Take your own food and bring back your waste." },
  { id: "rahumchera-viewpoint", name: "Rahumcherra View Point", district: "North Tripura (Rahumchhera)", category: "Nature", lat: 24.10, lng: 92.20, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 10, spread: 3, open: "06:00", close: "17:30", duration: 45, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A quiet roadside viewpoint popular with locals.",
    about: "Rahumcherra View Point is a quiet, offbeat roadside vantage point. It is popular with locals for hillside views and photos.",
    highlights: ["Hillside views", "Photography", "Quiet roadside stop"], howToReach: "By road in North Tripura. TODO: add directions.", tips: "A good short stop on the way to the Jampui Hills." },
  { id: "vanghmun-helipad-viewpoint", name: "Vanghmun Helipad Viewpoint", district: "North Tripura (Jampui Hills)", category: "Nature", lat: 24.03, lng: 92.27, underrated: true, // VERIFY coordinates
    popularity: 0.15, peakHour: 8, spread: 2.5, open: "05:30", close: "17:00", duration: 60, fee: "Free", bestSeason: "September to February", // VERIFY
    tagline: "Panoramic mountain and cloud-valley views high in the Jampui range.",
    about: "Vanghmun Helipad Viewpoint offers wide panoramic mountain and cloud-valley views if you are willing to drive further up into the Jampui range. The Jampui Hills average about 1,000 m, and from September to December the hills are often covered by floating clouds.",
    highlights: ["Panoramic mountain views", "Cloud valleys", "Jampui Hills"], howToReach: "Drive up into the Jampui Hills to Vanghmun. The hills are reachable by road from Dharmanagar and Kailashahar via Kanchanpur.", tips: "Go early for clear views and carry a jacket." },
  { id: "vanghmun-village", name: "Vanghmun Village", district: "North Tripura (Jampui Hills)", category: "Nature", lat: 24.03, lng: 92.27, underrated: true, // VERIFY coordinates
    popularity: 0.15, peakHour: 10, spread: 3, open: "07:00", close: "17:00", duration: 90, fee: "Free", bestSeason: "September to February", // VERIFY
    tagline: "The cleanest village in Tripura, high in the Jampui Hills.",
    about: "Vanghmun is a remote village high in the Jampui Hills in North East India, notable for its cleanliness. It has earned a reputation as the cleanest village in Tripura. It is also the headquarters of the Jampui R.D. Block.",
    highlights: ["Cleanest village in Tripura", "Jampui Hills setting", "Cool weather"], howToReach: "By road from Dharmanagar or Kailashahar via Kanchanpur, then up into the hills.", tips: "Respect village rules. Do not litter and ask before photographing people." },
  { id: "bongshul-viewpoint", name: "Bongshul View Point", district: "North Tripura (Jampui Hills)", category: "Nature", lat: 24.00, lng: 92.27, underrated: true, // VERIFY coordinates
    popularity: 0.08, peakHour: 9, spread: 3, open: "06:00", close: "17:00", duration: 45, fee: "Free", bestSeason: "October to February", // VERIFY
    tagline: "A quiet hill viewpoint in North Tripura.",
    about: "Bongshul View Point is a quiet viewpoint in North Tripura with hill views. TODO (project team): I could not find a reliable source with more details. Add the exact location and what can be seen from here.",
    highlights: ["Hill views", "Quiet"], howToReach: "TODO: add directions.", tips: "Go in the morning." },
  { id: "vomthat-waterfall", name: "Vomthat Waterfall", district: "North Tripura (Jampui Hills)", category: "Nature", lat: 24.00, lng: 92.25, underrated: true, // VERIFY coordinates
    popularity: 0.08, peakHour: 10, spread: 3, open: "07:00", close: "16:00", duration: 90, fee: "Free", bestSeason: "Monsoon and just after", // VERIFY
    tagline: "A hill waterfall in North Tripura.",
    about: "Vomthat Waterfall is a waterfall in North Tripura. TODO (project team): I could not find a reliable source with the exact location, height or route. Add the details after checking locally.",
    highlights: ["Waterfall", "Hill surroundings"], howToReach: "TODO: add directions.", tips: "Rocks are slippery. Take a local guide." },
  { id: "shermuntilla-viewpoint", name: "Shermuntilla Viewpoint", district: "North Tripura (Shermuntilla)", category: "Nature", lat: 24.25, lng: 92.10, underrated: true, // VERIFY coordinates
    popularity: 0.08, peakHour: 9, spread: 3, open: "06:00", close: "17:00", duration: 60, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A hilltop viewpoint in North Tripura.",
    about: "Shermuntilla Viewpoint is a hilltop viewpoint in North Tripura. TODO (project team): I could not find a reliable source with more details. Add the exact location and views.",
    highlights: ["Hilltop views", "Quiet"], howToReach: "TODO: add directions.", tips: "Go in the morning." },
  { id: "jampui-sunset-point", name: "Jampui Hill Sunset Point", district: "North Tripura (Jampui Hills)", category: "Nature", lat: 24.00, lng: 92.27, underrated: false, // VERIFY coordinates
    popularity: 0.2, peakHour: 16.5, spread: 2, open: "09:00", close: "18:30", duration: 75, fee: "Free", bestSeason: "October to February", // VERIFY
    tagline: "Watch the sun set from the Jampui Hills.",
    about: "Tourists can watch both sunrise and sunset from various viewpoints in the Jampui Hills, which lie on the Mizoram border in North Tripura. This is one of the sunset points. TODO: add its exact location.",
    highlights: ["Sunset views", "Photography", "Cool hill weather"], howToReach: "By road into the Jampui Hills via Kanchanpur.", tips: "Reach before 4:30 PM and plan your return before dark." },
  { id: "behliangchhip-yma-park", name: "Behliangchhip YMA Park", district: "North Tripura (Jampui Hills)", category: "Leisure", lat: 23.95, lng: 92.27, underrated: true, // VERIFY coordinates
    popularity: 0.08, peakHour: 10, spread: 3, open: "08:00", close: "17:00", duration: 60, fee: "Free", bestSeason: "October to February", // VERIFY
    tagline: "A community park in a Jampui Hills village.",
    about: "Behliangchhip is one of the Mizo villages of the Jampui Hills, and the YMA (Young Mizo Association) Park is a community park there. TODO (project team): I could not find a reliable source with more details. Add what the park offers after checking locally.",
    highlights: ["Jampui Hills village", "Mizo community culture"], howToReach: "By road in the Jampui Hills, between Vanghmun and Sabual.", tips: "Respect local customs." },

  /* ---------- UNAKOTI ---------- */
  { id: "bor-mon", name: "Bor Mon (Big Mountain)", district: "Unakoti (Kailashahar)", category: "Nature", lat: 24.33, lng: 92.02, underrated: true, // VERIFY coordinates
    popularity: 0.08, peakHour: 9, spread: 3, open: "06:00", close: "17:00", duration: 120, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A big hill in Unakoti district.",
    about: "Bor Mon is a large hill (the name means 'big mountain') in Unakoti district. TODO (project team): I could not find a reliable source with more details. Add the exact location, height and viewpoint details.",
    highlights: ["Hill views", "Quiet nature"], howToReach: "TODO: add directions from Kailashahar.", tips: "Start early and carry water." },
  { id: "tirupati-sringeri-temple", name: "Tirupati Sringeri Temple (Dulugaon)", district: "Unakoti (Dulugaon)", category: "Religious", lat: 24.20, lng: 92.00, underrated: true, // VERIFY coordinates
    popularity: 0.15, peakHour: 10, spread: 3, open: "06:00", close: "18:00", duration: 60, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A temple at Dulugaon in Unakoti district.",
    about: "Tirupati Sringeri Temple is a temple at Dulugaon in Unakoti district. TODO (project team): I could not find a reliable source with more details. Add the deity, the temple style and the best time to visit.",
    highlights: ["Temple", "Calm surroundings"], howToReach: "TODO: add directions.", tips: "Dress modestly. Check opening hours locally." },
  { id: "chini-bagan-viewpoint", name: "Chini Bagan Viewpoint", district: "Unakoti (Kailashahar)", category: "Nature", lat: 24.31, lng: 92.01, underrated: true, // VERIFY coordinates
    popularity: 0.08, peakHour: 9, spread: 3, open: "06:00", close: "17:30", duration: 60, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A viewpoint over the green hills of Unakoti.",
    about: "Chini Bagan Viewpoint is a viewpoint in Unakoti district with hill and greenery views. TODO (project team): I could not find a reliable source with more details. Add the exact location and what can be seen.",
    highlights: ["Hill views", "Photography"], howToReach: "TODO: add directions.", tips: "Go in the morning or at sunset." },
  { id: "unakoti-hill-viewpoint", name: "Hill View Point (Unakoti)", district: "Unakoti (Kailashahar)", category: "Nature", lat: 24.32, lng: 92.00, underrated: true, // VERIFY coordinates and real name
    popularity: 0.08, peakHour: 9, spread: 3, open: "06:00", close: "17:30", duration: 60, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A hill viewpoint in Unakoti district.",
    about: "This is a hill viewpoint in Unakoti district. TODO (project team): replace this name and text with the real place name and the About text you collected.",
    highlights: ["Hill views", "Quiet"], howToReach: "TODO: add directions.", tips: "Go in the morning." }
);
PLACES.push(
  /* ---------- DHALAI ---------- */
  { id: "tirthamukh", name: "Tirthamukh", district: "Dhalai (Gandacherra)", category: "Religious", lat: 23.85, lng: 91.75, underrated: true, // VERIFY coordinates
    popularity: 0.3, peakHour: 11, spread: 3, open: "06:00", close: "17:00", duration: 90, fee: "Free", bestSeason: "Mid-January fair, and October to March", // VERIFY
    tagline: "A river-confluence pilgrimage spot, famous for its Poush Sankranti fair.",
    about: "Tirthamukh is a religious destination near the meeting point of rivers, close to Dumboor in Dhalai district. Every year, around Poush Sankranti in mid-January, a large fair is held here. Pilgrims and local families, including many from tribal communities, come to take a holy dip and to enjoy the stalls and cultural programmes. Outside the fair season it is a peaceful riverside spot surrounded by green hills. TODO: add the exact date of the fair each year.",
    highlights: ["Poush Sankranti fair", "Holy dip at the river", "Green hill surroundings", "Near Dumboor Lake"], howToReach: "Near Gandacherra in Dhalai district. TODO: add the road route from Agartala.", tips: "The fair is very crowded, so go early in the day. Take your own water." },
  { id: "narikel-kunja", name: "Narikel Kunja (Dumboor Lake)", district: "Dhalai (Dumboor)", category: "Nature", lat: 23.83, lng: 91.78, underrated: false, // VERIFY coordinates
    popularity: 0.35, peakHour: 12, spread: 3, open: "08:00", close: "16:30", duration: 90, fee: "Boat ticket (check locally)", bestSeason: "October to March", // VERIFY
    tagline: "A coconut-tree island in the middle of Dumboor Lake.",
    about: "Narikel Kunja is one of the islands of Dumboor Lake, the large reservoir of the Gomati river. The island is known for its coconut palms, which is how it got its name ('narikel' means coconut). You reach it by boat across the lake, with green hills on every side. It is a calm spot for a short walk, photos and a picnic, and it is often combined with a boat ride around the lake.",
    highlights: ["Boat ride on Dumboor Lake", "Coconut palm island", "Hill and lake scenery", "Picnic spot"], howToReach: "By boat from the Dumboor Lake boat point in Dhalai district.", tips: "Boats may stop in rough weather. Carry water and snacks." },
  { id: "longtharai-mandir", name: "Longtharai Mandir", district: "Dhalai (Longtharai Valley)", category: "Religious", lat: 23.90, lng: 91.92, underrated: true, // VERIFY coordinates
    popularity: 0.2, peakHour: 10, spread: 3, open: "06:00", close: "17:00", duration: 75, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A hill temple in the Longtharai range, linked to a Shiva legend.",
    about: "Longtharai Mandir is the best-known temple of the Longtharai hill range in Dhalai district. In the Kok-Borok language, Longtharai is a name of Lord Shiva, and local belief connects the hills with Shiva resting here on his way back from Kailash. The temple sits in forested hill country, so the visit combines a religious stop with quiet hill scenery. It is a good pairing with the Longtarai Viewpoint.",
    highlights: ["Shiva legend of the hills", "Forested hill scenery", "Near Longtarai Viewpoint"], howToReach: "In Longtharai Valley subdivision, Dhalai. TODO: add the route from Ambassa.", tips: "Dress modestly and go in the morning." },

  /* ---------- GOMATI ---------- */
  { id: "chabimura", name: "Chabimura (Debtamura rock carvings)", district: "Gomati (Amarpur)", category: "Heritage", lat: 23.52, lng: 91.67, underrated: false, // VERIFY coordinates
    popularity: 0.4, peakHour: 11, spread: 3, open: "08:00", close: "15:30", duration: 150, fee: "Boat ticket (check locally)", bestSeason: "October to March", // VERIFY
    tagline: "Giant rock carvings of Hindu deities on cliffs above the Gomati river.",
    about: "Chabimura is famous for its ancient rock carvings of Hindu deities, cut into the steep hill walls along the Gomati river near Amarpur. The carvings show gods such as Durga, Shiva and Vishnu, and look best when seen from the water. Visitors travel by boat along the river, passing forest-covered hills on both sides. It is one of the most unusual sightseeing trips in Tripura and is often compared with the carvings of Unakoti.",
    highlights: ["Huge rock-cut deity carvings", "Boat trip on the Gomati", "Forested river gorge", "Quiet and scenic"], howToReach: "Boat from Amarpur on the Gomati river. TODO: add the boat point and trip time.", tips: "Go in the morning. Wear shoes with grip and carry water. Boat service can stop in the monsoon." },
  { id: "bhubaneswari-temple", name: "Bhubaneswari Temple", district: "Gomati (Udaipur)", category: "Religious", lat: 23.53, lng: 91.49, underrated: false, // VERIFY coordinates
    popularity: 0.35, peakHour: 10, spread: 3, open: "06:00", close: "18:00", duration: 60, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A royal-era temple on the bank of the Gomati river at Udaipur.",
    about: "Bhubaneswari Temple stands on the bank of the Gomati river in Udaipur and is dedicated to the goddess Bhubaneswari. It was built in the royal period of the Manikya kings of Tripura and is known for its simple stone-and-brick style and its calm riverside setting. The temple is also remembered in Bengali literature, because Rabindranath Tagore drew on it for his works. It is easy to visit together with the Udaipur lakes and Tripura Sundari Temple.",
    highlights: ["Riverside temple", "Royal-period architecture", "Link with Tagore's writing", "Near Udaipur lakes"], howToReach: "In Udaipur town, on the Gomati river bank.", tips: "Visit in the morning. Dress modestly." },
  { id: "udaipur-rajbari", name: "Old Rajbari, Udaipur (palace ruins)", district: "Gomati (Udaipur)", category: "Heritage", lat: 23.53, lng: 91.48, underrated: true, // VERIFY coordinates
    popularity: 0.15, peakHour: 11, spread: 3, open: "09:00", close: "16:30", duration: 60, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "The remains of the old royal seat of the Manikya rulers at Udaipur.",
    about: "Udaipur was once an important royal town of the Manikya rulers of Tripura, and the old Rajbari site recalls that period. What remains today are ruins and old structures among the town's temples and lakes. It is a quiet place for people who like historical sites, and it makes a good short stop on a heritage walk through Udaipur. TODO: add the exact location and what is visible today.",
    highlights: ["Royal-period ruins", "Near Udaipur temples and lakes", "Quiet heritage stop"], howToReach: "In Udaipur town. TODO: add the exact spot.", tips: "Combine with Bhubaneswari Temple and Amar Sagar." },
  { id: "gumti-wildlife-sanctuary", name: "Gumti Wildlife Sanctuary", district: "Gomati (Gumti)", category: "Nature", lat: 23.60, lng: 91.75, underrated: true, // VERIFY coordinates
    popularity: 0.12, peakHour: 10, spread: 3, open: "08:00", close: "16:00", duration: 150, fee: "Entry ticket (check locally)", bestSeason: "November to March", // VERIFY
    tagline: "A large forest sanctuary around the Gomati river and Dumboor Lake area.",
    about: "Gumti (Gomati) Wildlife Sanctuary is a protected forest area in the hills around the Gomati river, close to the Dumboor Lake region. It is known for its biodiversity, with dense forest, birds and forest animals. It is much larger and wilder than the popular zoo-style sanctuaries, so visits usually need planning and, in many parts, a local guide. TODO: check entry rules and which animals are commonly seen with the forest department.",
    highlights: ["Large protected forest", "Birdwatching", "Wildlife", "Close to Dumboor Lake"], howToReach: "TODO: add the gate or access point from Udaipur or Amarpur.", tips: "Check permission with the forest office first. Go in the early morning." },
  { id: "amar-sagar", name: "Amar Sagar Lake", district: "Gomati (Udaipur)", category: "Heritage", lat: 23.535, lng: 91.483, underrated: false, // VERIFY coordinates
    popularity: 0.25, peakHour: 16, spread: 3, open: "06:00", close: "18:30", duration: 45, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A historic royal-period lake in the middle of Udaipur, with temples on its banks.",
    about: "Amar Sagar is a large historic lake in the heart of Udaipur, said to have been dug in the time of Maharaja Amar Manikya. Temples and old buildings stand around the banks, and the lake is a favourite place for locals to walk in the evening. It is one of several old lakes (dighis) that give Udaipur its name as the 'Lake City' of Tripura. It is a relaxed stop between visits to the temples.",
    highlights: ["Historic lake", "Temples on the banks", "Evening walk", "Lake City of Tripura"], howToReach: "In the centre of Udaipur town.", tips: "Best around sunset. Combine with the other Udaipur lakes." },
  { id: "jagannath-dighi", name: "Jagannath Dighi", district: "Gomati (Udaipur)", category: "Heritage", lat: 23.532, lng: 91.485, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 16, spread: 3, open: "06:00", close: "18:30", duration: 30, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A quiet old tank in Udaipur linked with a nearby Jagannath temple.",
    about: "Jagannath Dighi is one of the old water tanks of Udaipur and is connected with local religious life, because a Jagannath temple stands nearby. Like other dighis in the town, it is a calm spot with trees and old steps, used by locals through the day. TODO: add the exact history and temple name after checking locally.",
    highlights: ["Old water tank", "Local religious spot", "Quiet"], howToReach: "In Udaipur town. TODO: add the exact spot.", tips: "A short stop in the Udaipur lake circuit." },
  { id: "kalyan-sagar", name: "Kalyan Sagar", district: "Gomati (Udaipur)", category: "Religious", lat: 23.51, lng: 91.48, underrated: false, // VERIFY coordinates
    popularity: 0.55, peakHour: 11, spread: 3, open: "06:00", close: "19:00", duration: 45, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "The large lake beside Tripura Sundari Temple, known for its fish and turtles.",
    about: "Kalyan Sagar is the big lake just beside Tripura Sundari Temple (Matabari). It is a sacred water body in the temple complex, where visitors feed the fish and turtles and sit on the banks. The lake is believed to have been dug in the royal period and adds a calm, scenic setting to the busy temple visit. It is usually visited together with the temple and is very crowded on festival days.",
    highlights: ["Beside Matabari", "Fish and turtles", "Peaceful lake view", "Sacred water body"], howToReach: "Next to Tripura Sundari Temple, Matabari, Udaipur.", tips: "Visit early to avoid festival crowds." },
  { id: "mahadev-dighi", name: "Mahadev Dighi", district: "Gomati (Udaipur)", category: "Heritage", lat: 23.53, lng: 91.49, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 16, spread: 3, open: "06:00", close: "18:30", duration: 30, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "An old temple-side tank in Udaipur.",
    about: "Mahadev Dighi is one of the old water tanks of Udaipur and is associated with a Shiva (Mahadev) temple nearby, which is the reason for its name. Like the other dighis of the town, it is a quiet spot used by locals for walks and rituals. TODO: add the exact history and temple details after checking locally.",
    highlights: ["Old water tank", "Shiva temple link", "Quiet"], howToReach: "In Udaipur town. TODO: add the exact spot.", tips: "Visit on a short walk between other Udaipur sights." },

  /* ---------- KHOWAI ---------- */
  { id: "banabithi-eco-park", name: "Banabithi Eco Park", district: "Khowai (Khowai)", category: "Nature", lat: 24.07, lng: 91.60, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 12, spread: 3, open: "09:00", close: "17:00", duration: 90, fee: "Free or small ticket (check locally)", bestSeason: "October to March", // VERIFY
    tagline: "A green park listed among Khowai's local attractions.",
    about: "Banabithi is a local tourist spot listed among the attractions of Khowai district. It is an eco-park style place for walks and relaxing among trees, popular mostly with local families. TODO (project team): I could not find a reliable source with more details. Add the exact location, facilities and entry rules after checking locally.",
    highlights: ["Green park", "Family outing", "Quiet"], howToReach: "In or near Khowai town. TODO: add directions.", tips: "Ask locally for exact timings." },

  /* ---------- SEPAHIJALA ---------- */
  { id: "rudrasagar-lake", name: "Rudrasagar Lake", district: "Sepahijala (Melaghar)", category: "Nature", lat: 23.49, lng: 91.30, underrated: false, // VERIFY coordinates
    popularity: 0.55, peakHour: 11, spread: 3, open: "09:00", close: "17:00", duration: 90, fee: "Free (boat ticket extra)", bestSeason: "November to February", // VERIFY
    tagline: "The wetland lake that surrounds Neermahal, a bird-watching spot in winter.",
    about: "Rudrasagar is a large natural lake and wetland near Melaghar, and Neermahal, the water palace, stands in its middle. The lake is fed by streams from the surrounding area and is rich in fish and water plants. In winter, migratory birds visit, which makes it a good place for birdwatching, and fishing is an important local livelihood. Boat rides across the lake are the main way to enjoy the scenery and to reach the palace.",
    highlights: ["Wetland and birdlife", "Boat ride to Neermahal", "Fishing life", "Winter migratory birds"], howToReach: "At Melaghar, about 50 km from Agartala by road.", tips: "Go in winter for birds. Early morning boats are calmer." },
  { id: "kamalasagar", name: "Kamalasagar Lake", district: "Sepahijala (Kasba)", category: "Heritage", lat: 23.70, lng: 91.50, underrated: true, // VERIFY coordinates
    popularity: 0.25, peakHour: 11, spread: 3, open: "08:00", close: "17:30", duration: 60, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A scenic lake beside Kasba Kali Temple, close to the Bangladesh border.",
    about: "Kamalasagar is a large lake right next to Kasba Kali Temple, close to the Bangladesh border in the Kasba area. The calm water, with the temple on its bank, makes it a peaceful place for a walk or a short rest. It is said to have been dug in the royal period, and the lake is best seen together with the temple. On the far side lies Bangladesh, so you may see border posts nearby.",
    highlights: ["Lake beside Kasba Kali Temple", "Close to the border", "Quiet walk"], howToReach: "In Kasba area, Sepahijala district. TODO: add distance from Agartala.", tips: "Carry an ID, as the area is near the border. Combine with Kasba Kali Bari." },

  /* ---------- SOUTH TRIPURA ---------- */
  { id: "trishna-butterfly-park", name: "Trishna Butterfly Park", district: "South Tripura (Trishna)", category: "Nature", lat: 23.42, lng: 91.31, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 11, spread: 3, open: "09:00", close: "16:00", duration: 60, fee: "Free or small ticket (check locally)", bestSeason: "October to March", // VERIFY
    tagline: "A butterfly garden linked to the Trishna wildlife tourism area.",
    about: "Trishna Butterfly Park is a nature attraction connected to the Trishna Wildlife Sanctuary area. Butterfly parks are small gardens planted with flowering plants that attract butterflies, so the best time to visit is in sunny late morning when they are most active. TODO (project team): I could not find a reliable source with more details. Add the exact location, entry rules and the species seen after checking locally.",
    highlights: ["Butterflies", "Garden walk", "Near Trishna Wildlife Sanctuary"], howToReach: "In the Trishna sanctuary area. TODO: add directions.", tips: "Visit on a sunny late morning." },
  { id: "maitree-udyan", name: "Bharat-Bangla Maitree Udyan", district: "South Tripura (Sabroom)", category: "Leisure", lat: 23.00, lng: 91.72, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 16, spread: 3, open: "09:00", close: "17:30", duration: 60, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A friendship park about the India-Bangladesh relationship.",
    about: "Bharat-Bangla Maitree Udyan is a memorial park that stands for the friendship and shared history of India and Bangladesh. It is in the southern border region, close to the Sabroom area, where Tripura meets Bangladesh. The garden is a quiet place for a short stop and fits well with a trip to the Maitri Setu and the Srinagar Border Haat. TODO: add what the park contains after checking locally.",
    highlights: ["India-Bangladesh friendship memorial", "Near Maitri Setu", "Garden"], howToReach: "In the Sabroom border area. TODO: add directions.", tips: "Carry an ID card in the border area." },

  /* ---------- UNAKOTI ---------- */
  { id: "bhabatarini-temple", name: "Bhabatarini Temple", district: "Unakoti (Kailashahar)", category: "Religious", lat: 24.33, lng: 92.01, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 10, spread: 3, open: "06:00", close: "18:00", duration: 45, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A temple marked on the Tripura government tourist map.",
    about: "Bhabatarini Temple is a religious site shown on the Government of Tripura tourist map for the Unakoti region. It is dedicated to the goddess Bhabatarini, a form of Kali worshipped in Bengal and Tripura. TODO (project team): I could not find a reliable source with more details. Add the exact location, the temple style and the festival days after checking with the tourism office.",
    highlights: ["Goddess temple", "On the state tourist map"], howToReach: "TODO: add directions from Kailashahar.", tips: "Dress modestly. Check opening hours locally." },
  { id: "brahmakunda-temple", name: "Brahmakunda Temple", district: "Unakoti (Kailashahar)", category: "Religious", lat: 24.30, lng: 92.00, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 10, spread: 3, open: "06:00", close: "18:00", duration: 45, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A religious site marked on the state tourist map.",
    about: "Brahmakunda Temple is a religious site identified on the Government of Tripura tourist map for the Unakoti region. TODO (project team): I could not find a reliable source with more details. Add the deity, the exact location and any local story after checking with the tourism office or locals.",
    highlights: ["Temple", "On the state tourist map"], howToReach: "TODO: add directions.", tips: "Check opening hours locally." },

  /* ---------- WEST TRIPURA ---------- */
  { id: "kunjaban-palace", name: "Kunjaban Palace", district: "West Tripura (Agartala)", category: "Heritage", lat: 23.84, lng: 91.29, underrated: false, // VERIFY coordinates
    popularity: 0.3, peakHour: 11, spread: 3, open: "09:00", close: "17:00", duration: 45, fee: "Check locally (may be restricted)", bestSeason: "October to March", // VERIFY
    tagline: "A royal residence of the Manikya dynasty in Agartala, linked to Rabindranath Tagore.",
    about: "Kunjaban Palace is a royal residence of the Manikya rulers of Tripura in Agartala, built in a garden setting. It is connected with Rabindranath Tagore, who was a friend of the Tripura royal family and stayed here. Today the palace is used as an official residence, so public access can be limited, but the outer view of the building and the garden area are worth seeing. It lies close to Benuban Vihar and the main Agartala sights.",
    highlights: ["Royal residence", "Link with Tagore", "Garden setting", "Near Benuban Vihar"], howToReach: "In Agartala city.", tips: "Check locally if entry is allowed on the day of your visit." },
  { id: "laxminarayan-temple", name: "Laxminarayan Temple", district: "West Tripura (Agartala)", category: "Religious", lat: 23.83, lng: 91.28, underrated: false, // VERIFY coordinates
    popularity: 0.3, peakHour: 18, spread: 2.5, open: "05:30", close: "20:30", duration: 45, fee: "Free", bestSeason: "All year", // VERIFY
    tagline: "A well-known Vishnu temple in the middle of Agartala.",
    about: "Laxminarayan Temple is a popular Hindu temple in Agartala dedicated to Lord Vishnu and Goddess Lakshmi. It is visited daily by local devotees, and the evening aarti is the busiest time. It is easy to reach from the city centre and is usually included in a one-day Agartala temple trip. TODO: add the exact history and architecture details after checking locally.",
    highlights: ["Vishnu and Lakshmi worship", "Evening aarti", "Easy city visit"], howToReach: "In Agartala city centre.", tips: "Go in the morning for fewer people. Dress modestly." },
  { id: "uma-maheshwari-temple", name: "Uma Maheshwari Temple", district: "West Tripura (Agartala)", category: "Religious", lat: 23.84, lng: 91.28, underrated: true, // VERIFY coordinates
    popularity: 0.15, peakHour: 17, spread: 2.5, open: "05:30", close: "20:00", duration: 45, fee: "Free", bestSeason: "All year", // VERIFY
    tagline: "A temple of Lord Shiva and Goddess Parvati in Agartala.",
    about: "Uma Maheshwari Temple is a Hindu temple in Agartala dedicated to Lord Shiva (Maheshwar) and Goddess Parvati (Uma). It is a local place of worship that is calmer than the big temples, and it is busiest on Mondays and during Shivaratri. TODO: add the exact location, history and festival dates after checking locally.",
    highlights: ["Shiva and Parvati", "Calm local temple", "Shivaratri festival"], howToReach: "In Agartala. TODO: add the exact route.", tips: "Visit in the morning. Dress modestly." },
  { id: "benuban-vihar", name: "Benuban Vihar", district: "West Tripura (Agartala)", category: "Religious", lat: 23.84, lng: 91.29, underrated: true, // VERIFY coordinates
    popularity: 0.2, peakHour: 10, spread: 3, open: "06:00", close: "17:00", duration: 45, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A peaceful Buddhist monastery in Agartala.",
    about: "Benuban Vihar is a Buddhist religious site in Agartala known for its calm and quiet atmosphere. It is a place where monks live and where visitors can see a Buddha image, sit quietly and enjoy the garden-like grounds in the middle of a busy city. It is close to Kunjaban Palace, so the two can be visited in one trip. TODO: add the year it was founded after checking locally.",
    highlights: ["Buddhist monastery", "Calm garden setting", "Near Kunjaban Palace"], howToReach: "In the Kunjaban area, Agartala.", tips: "Be quiet, dress modestly and ask before taking photos inside." },
  { id: "gedu-mia-mosque", name: "Gedu Mia's Mosque", district: "West Tripura (Agartala)", category: "Religious", lat: 23.83, lng: 91.28, underrated: true, // VERIFY coordinates
    popularity: 0.15, peakHour: 12, spread: 3, open: "06:00", close: "19:00", duration: 30, fee: "Free", bestSeason: "All year", // VERIFY
    tagline: "A well-known mosque and Islamic landmark in Agartala.",
    about: "Gedu Mia's Mosque is an important Islamic place of worship and a well-known landmark in Agartala. It is named after Gedu Mia, a respected local figure, and is an example of the city's mixed religious heritage, alongside its temples and Buddhist sites. Visitors are welcome to see the exterior and the calm prayer area outside prayer times. TODO: add the year built and architecture details after checking locally.",
    highlights: ["Islamic landmark", "Agartala's religious diversity", "Quiet visit"], howToReach: "In Agartala city.", tips: "Avoid prayer times, dress modestly, and remove shoes at the entrance." },
  { id: "khumulwng-eco-park", name: "Khumulwng Eco Park", district: "West Tripura (Khumulwng)", category: "Nature", lat: 23.93, lng: 91.40, underrated: true, // VERIFY coordinates
    popularity: 0.15, peakHour: 12, spread: 3, open: "09:00", close: "17:00", duration: 90, fee: "Free or small ticket (check locally)", bestSeason: "October to March", // VERIFY
    tagline: "A green eco-park in Khumulwng, the town of the Tripura tribal council.",
    about: "Khumulwng is the headquarters of the Tripura Tribal Areas Autonomous District Council, a short drive from Agartala, and the eco park here is a green place for walks and family outings. It is a good short escape from the city for people who want fresh air and trees. TODO (project team): I could not find a reliable source with more details. Add facilities and timings after checking locally.",
    highlights: ["Eco park", "Short trip from Agartala", "Walks and picnic"], howToReach: "In Khumulwng, about 12 km from Agartala.", tips: "Go on a weekday morning to avoid crowds." },
  { id: "durgabari-tea-estate", name: "Durgabari Tea Estate", district: "West Tripura (Agartala)", category: "Leisure", lat: 23.87, lng: 91.28, underrated: true, // VERIFY coordinates
    popularity: 0.2, peakHour: 10, spread: 3, open: "08:00", close: "16:30", duration: 75, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A tea estate close to Agartala where you can see Tripura's tea culture.",
    about: "Durgabari Tea Estate is a tea-growing area near Agartala, listed on the national tourism website as a place to explore Tripura's tea culture. Tripura produces tea in several estates, and you can see the neat rows of bushes, the workers and the surrounding green hills. A tea museum has been planned at this estate. It is a short and easy trip from the city for photos and a quiet walk.",
    highlights: ["Tea bushes and green hills", "Tea culture", "Close to Agartala"], howToReach: "Near Agartala, by road. TODO: add the exact route.", tips: "Ask permission before entering working areas." },
  { id: "purbasha", name: "Purbasha (handicraft emporium)", district: "West Tripura (Agartala)", category: "Leisure", lat: 23.83, lng: 91.28, underrated: true, // VERIFY coordinates
    popularity: 0.2, peakHour: 17, spread: 3, open: "10:00", close: "19:00", duration: 60, fee: "Free", bestSeason: "All year", // VERIFY hours and closing days
    tagline: "The state emporium for Tripura's bamboo, cane and tribal handicrafts.",
    about: "Purbasha is the government emporium in Agartala that sells traditional products of Tripura, especially bamboo and cane items, tribal handloom textiles and other handicrafts. It is a good place to buy souvenirs with fixed prices and to see the work of local artisans in one place. A visit here pairs well with the Agartala palace and temple sights.",
    highlights: ["Bamboo and cane products", "Tribal handloom textiles", "Souvenirs at fixed prices"], howToReach: "In Agartala city.", tips: "Check closing days locally. Cash and cards are usually accepted." }
);

PLACES.push(
  /* ---------- DHALAI ---------- */
  { id: "setrai-waterfall", name: "Setrai Waterfall", district: "Dhalai (Durgachowmuhani)", category: "Nature", lat: 23.90, lng: 91.88, underrated: true, // VERIFY coordinates
    popularity: 0.08, peakHour: 10, spread: 3, open: "07:00", close: "16:00", duration: 120, fee: "Free", bestSeason: "Monsoon and just after", // VERIFY
    tagline: "A green waterfall in the Durgachowmuhani area of Dhalai.",
    about: "Setrai Waterfall is a natural waterfall surrounded by forest and greenery in the Durgachowmuhani area of Dhalai district, and it is mentioned in the Dhalai district profile. Like most waterfalls in the hill districts, the flow is strongest during and after the monsoon, and the surroundings are quiet because very few tourists come here. It suits visitors who like offbeat nature spots and short forest walks. TODO: add the exact route and the walking distance from the road after checking locally.",
    highlights: ["Forest waterfall", "Offbeat and quiet", "Listed in the Dhalai district profile"], howToReach: "In the Durgachowmuhani area, Dhalai district. TODO: add the route from Ambassa.", tips: "Rocks are slippery in the rains. Go with a local guide." },
  { id: "sania-reang-para-waterfall", name: "Sania Reang Para Waterfall (Tuisoi Waterfall)", district: "Dhalai (Saikar)", category: "Nature", lat: 24.15, lng: 91.85, underrated: true, // VERIFY coordinates
    popularity: 0.08, peakHour: 10, spread: 3, open: "07:00", close: "16:00", duration: 120, fee: "Free", bestSeason: "Monsoon and just after", // VERIFY
    tagline: "A scenic waterfall near Saikar village with views of the Kamalpur valley.",
    about: "Sania Reang Para Waterfall, also called a Tuisoi waterfall ('tuisoi' means a stream or small waterfall in Kok-Borok), lies near Saikar village in Dhalai district. It is known for its natural surroundings and for views over the Kamalpur valley. The village is a Reang community settlement, so the trip is also a chance to see local village life; please respect the villagers and their customs. TODO: add the exact route and the walking time after checking locally.",
    highlights: ["Waterfall", "Kamalpur valley views", "Reang village setting", "Offbeat"], howToReach: "Near Saikar village, close to Kamalpur in Dhalai. TODO: add the route.", tips: "Take a local guide and ask before taking photos of people." },
  { id: "halhuli-waterfall", name: "Halhuli Waterfall", district: "Dhalai (Dhalai)", category: "Nature", lat: 23.95, lng: 91.85, underrated: true, // VERIFY coordinates and exact district area
    popularity: 0.05, peakHour: 10, spread: 3, open: "07:00", close: "16:00", duration: 120, fee: "Free", bestSeason: "Monsoon and just after", // VERIFY
    tagline: "A little-known waterfall recorded in Dhalai district.",
    about: "Halhuli Waterfall is a waterfall recorded in Dhalai district in a water-resource database, but it is almost unknown to tourists. TODO (project team): I could not find a reliable source with the exact location, height or route. Do not publish this place until you have confirmed it with locals or the Dhalai tourism office.",
    highlights: ["Waterfall", "Very quiet"], howToReach: "TODO: add directions.", tips: "Confirm access and safety with locals before going." },

  /* ---------- SOUTH TRIPURA ---------- */
  { id: "sakyamuni-pagoda", name: "Sakyamuni World Peace Pagoda", district: "South Tripura (Belonia)", category: "Religious", lat: 23.25, lng: 91.46, underrated: true, // VERIFY coordinates and district
    popularity: 0.12, peakHour: 10, spread: 3, open: "06:00", close: "17:00", duration: 60, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A Buddhist pagoda dedicated to peace and the teachings of the Buddha.",
    about: "Sakyamuni World Peace Pagoda is a Buddhist religious site in South Tripura, associated with peace and the teachings of Gautama Buddha (Sakyamuni). South Tripura has a strong Buddhist tradition, seen at Pilak, Manubankul and Baikhora, so this pagoda fits well into a Buddhist-heritage trip. Visitors can sit quietly, see the Buddha image and enjoy the calm surroundings. TODO: add the exact location, the year it was built and the festival dates after checking locally.",
    highlights: ["Buddhist pagoda", "Peaceful atmosphere", "Part of the South Tripura Buddhist circuit"], howToReach: "In South Tripura, near Belonia. TODO: add directions.", tips: "Remove shoes, dress modestly and keep quiet." },
  { id: "baikhora-buddha-mandir", name: "Baikhora Buddha Mandir", district: "South Tripura (Baikhora)", category: "Religious", lat: 23.27, lng: 91.50, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 10, spread: 3, open: "06:00", close: "17:00", duration: 45, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A Buddhist temple in the Baikhora area of South Tripura.",
    about: "Baikhora Buddha Mandir is a Buddhist place of worship in the Baikhora area. The locality has agricultural surroundings and small villages, and the temple is the main attraction for visitors interested in the Buddhist culture of South Tripura. It pairs well with a trip to Pilak, Hrishyamukh and Manubankul. TODO: add the temple's story and festival dates after checking locally.",
    highlights: ["Buddhist temple", "Village setting", "Near Pilak circuit"], howToReach: "In the Baikhora area, South Tripura. TODO: add directions.", tips: "Respect the community, dress modestly and ask before taking photos inside." },
  { id: "belonia-eco-park", name: "Belonia Eco Park", district: "South Tripura (Belonia)", category: "Leisure", lat: 23.25, lng: 91.45, underrated: true, // VERIFY coordinates
    popularity: 0.12, peakHour: 16, spread: 3, open: "09:00", close: "18:00", duration: 75, fee: "Free or small ticket (check locally)", bestSeason: "October to March", // VERIFY
    tagline: "A local green park in Belonia town for walks and family outings.",
    about: "Belonia Eco Park is a local recreational green space in Belonia, the headquarters of South Tripura district. It is a simple place for a walk, a rest and a family outing between longer trips to Pilak, Dashori Waterfall or Sabroom. TODO (project team): I could not find a reliable source with more details. Add the facilities and timings after checking locally.",
    highlights: ["Green space", "Family outing", "In Belonia town"], howToReach: "In Belonia town.", tips: "Good for a short evening stop." },
  { id: "dhananjay-tripura-eco-park", name: "Dhananjay Tripura Eco Park", district: "South Tripura (Belonia)", category: "Nature", lat: 23.30, lng: 91.50, underrated: true, // VERIFY coordinates and district
    popularity: 0.1, peakHour: 12, spread: 3, open: "09:00", close: "17:00", duration: 90, fee: "Free or small ticket (check locally)", bestSeason: "October to March", // VERIFY
    tagline: "An eco-park listed in South Tripura travel guides.",
    about: "Dhananjay Tripura Eco Park is an eco-park attraction listed in travel guides for South Tripura. Eco-parks in Tripura are usually planted green areas with walking paths and picnic spots managed by the forest department or local bodies. TODO (project team): I could not find a reliable source with more details. Add the exact location, the person it is named after and its facilities after checking locally.",
    highlights: ["Eco park", "Picnic and walks"], howToReach: "TODO: add directions.", tips: "Ask locally for timings before going." },
  { id: "raj-rajeswari-temple", name: "Raj Rajeswari Temple", district: "South Tripura (Belonia)", category: "Religious", lat: 23.25, lng: 91.46, underrated: true, // VERIFY coordinates
    popularity: 0.1, peakHour: 10, spread: 3, open: "06:00", close: "18:00", duration: 45, fee: "Free", bestSeason: "October to March", // VERIFY
    tagline: "A local temple of the goddess Raj Rajeswari in South Tripura.",
    about: "Raj Rajeswari Temple is a local Hindu temple listed among the attractions of South Tripura. Raj Rajeswari is a name of the goddess, a form of Shakti, worshipped across India. The temple is mainly visited by local devotees. TODO (project team): I could not find a reliable source with more details. Add the exact location, the story of the temple and the festival days after checking locally.",
    highlights: ["Goddess temple", "Local worship"], howToReach: "In South Tripura. TODO: add directions.", tips: "Dress modestly. Check opening hours locally." }
);

const HIKES = {
  "unakoti": { level: "Easy", hours: 2, trail: "Forest steps and a trail past the rock carvings to the waterfall.", bestTime: "Early morning, October to March", note: "Steps are slippery after rain. VERIFY." },
  "baramura-eco-park": { level: "Moderate", hours: 3, trail: "Marked trekking trails with viewpoints through the Baramura hills.", bestTime: "Morning, November to February", note: "Carry water. Check trail status with the park office. VERIFY." },
  "montang-valley": { level: "Moderate", hours: 3, trail: "Hill walks above the clouds with valley views.", bestTime: "Sunrise, winter months", note: "Mist can hide the path, go in a group. VERIFY." },
  "dumala-waterfall": { level: "Moderate", hours: 2, trail: "Forest trail to the waterfall pool.", bestTime: "Morning, after the rains", note: "Rocks are slippery. Take a local guide. VERIFY." },
  "jampui": { level: "Easy", hours: 3, trail: "Ridge and viewpoint walks in the Jampui hills.", bestTime: "Sunrise, October to January", note: "Cold mornings, carry a light jacket. VERIFY." },
   "surma-dongur-waterfall": { level: "Moderate", hours: 3, trail: "Forest trek to the waterfall.", bestTime: "Morning, after the rains", note: "Take a local guide. VERIFY." },
  "betlingchhip": { level: "Moderate", hours: 4, trail: "Hike or scramble from Sabual village to the highest peak of Tripura (about 930 m).", bestTime: "Start before sunrise, October to February", note: "Carry water and go with a local guide. VERIFY the exact trail." },
  "dashori-waterfall": { level: "Moderate", hours: 3, trail: "Walk through forest to the waterfall.", bestTime: "October to March", note: "Avoid heavy-rain days. VERIFY." },
  "shilchhara-waterfall": { level: "Easy", hours: 1, trail: "Forest walk, a log bridge over a stream, then uphill to the waterfall and cave.", bestTime: "October to March", note: "Poor road, final stretch on foot. No shops nearby." },
};

const FAST_TRACK = { "tripura-sundari": { perHour: 60 } };
PLACES.forEach((p) => { if (HIKES[p.id]) p.hike = HIKES[p.id]; if (FAST_TRACK[p.id]) p.fastTrack = FAST_TRACK[p.id]; });

