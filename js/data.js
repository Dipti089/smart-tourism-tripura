/* ==========================================================
   DATA: tourist places (SAMPLE DATA for the prototype)
   - Edit / add places here. Verify timings, fees and coordinates
     with official Tripura Tourism sources before final submission.
   - popularity: 0..1 (how famous the place is)  -> drives crowd level
   - underrated: true -> promoted by the "Discover" feature
   - peakHour / spread: when visitors arrive most (24h clock)
   - photo: optional, e.g. "images/neermahal.jpg" (put file in /images)
   ========================================================== */

const BASE = { name: "Agartala (start point)", lat: 23.8315, lng: 91.2868 };

const PLACES = [
  {
    id: "ujjayanta", name: "Ujjayanta Palace", district: "West Tripura (Agartala)",
    category: "Heritage", lat: 23.8355, lng: 91.2830, underrated: false,
    popularity: 0.95, peakHour: 12.5, spread: 2.5, open: "10:00", close: "17:00", duration: 90,
    fee: "Nominal ticket for museum (check at gate)", bestSeason: "October to March",
    tagline: "The royal palace of the Manikya dynasty, in the heart of Agartala.",
    history: "Ujjayanta Palace was built between 1899 and 1901 by Maharaja Radha Kishore Manikya of the Manikya dynasty, which ruled Tripura for centuries. Designed in the Indo-Saracenic style with domes and arches, it stands among Mughal-style gardens and two large ponds. The name is said to have been given by Rabindranath Tagore, who had a close bond with the royal family. After Tripura joined India the palace housed the state legislative assembly, and today it hosts the state museum showing the history, tribal culture and art of Tripura.",
    highlights: ["Indo-Saracenic architecture and large central dome", "Mughal-style gardens and twin ponds", "State museum galleries on tribal life and royal history", "Evening lighting of the palace"],
    howToReach: "In the centre of Agartala; a short auto or taxi ride from the railway station and about 12 km from Agartala airport (MBB).",
    tips: "Go in the morning on a weekday to avoid queues. Photography rules inside the museum may differ, so ask at the entrance."
  },
  {
    id: "neermahal", name: "Neermahal", district: "Sepahijala (Melaghar)",
    category: "Heritage", lat: 23.5063, lng: 91.3057, underrated: false,
    popularity: 0.85, peakHour: 13, spread: 2.3, open: "09:00", close: "17:00", duration: 90,
    fee: "Boat ticket plus entry (check locally)", bestSeason: "October to February",
    tagline: "A lake palace floating in the middle of Rudrasagar Lake.",
    history: "Neermahal, meaning 'water palace', was built by Maharaja Bir Bikram Kishore Manikya as a summer residence and completed in 1938. It rises from the waters of Rudrasagar Lake near Melaghar and mixes Hindu and Mughal styles in its domes, pavilions and terraces. The palace is reached only by boat, and it is lit up in the evening during events and festivals.",
    highlights: ["Boat ride across Rudrasagar Lake", "Domes and kiosks in Hindu and Mughal style", "Sunset views over the lake", "Migratory birds in winter"],
    howToReach: "About 50 to 55 km from Agartala by road to Melaghar; buses and taxis are available. Boats run from the Melaghar ghat.",
    tips: "Boat services depend on water level and weather, so check the day before. Carry water and a cap."
  },
  {
    id: "unakoti", name: "Unakoti", district: "Unakoti (Kailashahar)",
    category: "Heritage", lat: 24.3232, lng: 92.0710, underrated: false,
    popularity: 0.5, peakHour: 11.5, spread: 3, open: "07:00", close: "17:00", duration: 150,
    fee: "Free or nominal (check locally)", bestSeason: "October to April",
    tagline: "Giant rock-cut Shiva carvings hidden in a forested hillside.",
    history: "Unakoti is an ancient Shaiva site with huge rock-cut reliefs and stone images, believed to date from roughly the 7th to 9th century. The best known figure is the massive Unakotiswara Kal Bhairava head, several metres tall. A local legend says that one crore (koti) minus one gods and goddesses stopped here with Lord Shiva for the night, which is how the place got its name. The Ashokastami Mela is held here every year in spring.",
    highlights: ["Unakotiswara Kal Bhairava carving", "Ganesha and other deity reliefs", "Forest trail with a waterfall", "Ashokastami Mela in April"],
    howToReach: "About 8 km from Kailashahar, which is roughly 150 km from Agartala; the nearest railway station is Dharmanagar or Kumarghat. Taxis run from Kailashahar.",
    tips: "Wear shoes with grip, the steps and trail can be slippery after rain. Start early."
  },
  {
    id: "tripura-sundari", name: "Tripura Sundari Temple (Matabari)", district: "Gomati (Udaipur)",
    category: "Religious", lat: 23.5058, lng: 91.4856, underrated: false,
    popularity: 0.9, peakHour: 11, spread: 3.5, open: "06:00", close: "20:00", duration: 60,
    fee: "Free entry", bestSeason: "All year, especially Diwali time",
    tagline: "One of the 51 Shakti Peethas, on a tortoise-shaped hill.",
    history: "The temple was built in 1501 by Maharaja Dhanya Manikya and is counted among the 51 Shakti Peethas. The hill on which it stands is shaped like a tortoise, so the site is also called Kurma Pitha. Next to the temple is the Kalyan Sagar lake, home to large fish and turtles that devotees feed. The famous Diwali Mela draws very large crowds every year.",
    highlights: ["Red-domed temple of Goddess Tripura Sundari", "Kalyan Sagar lake with turtles and fish", "Local sweets (pera) sold outside", "Diwali Mela"],
    howToReach: "About 55 km from Agartala, near Udaipur town; frequent buses and shared taxis.",
    tips: "Avoid Diwali and weekends if you want a quiet visit. Dress modestly."
  },
  {
    id: "sepahijala", name: "Sepahijala Wildlife Sanctuary", district: "Sepahijala (Bishalgarh)",
    category: "Nature", lat: 23.6620, lng: 91.3050, underrated: false,
    popularity: 0.7, peakHour: 11.5, spread: 3, open: "09:00", close: "16:30", duration: 120,
    fee: "Entry ticket (check locally)", bestSeason: "November to March",
    tagline: "Forest, lake, zoo and the famous spectacled monkeys.",
    history: "Sepahijala is a forest sanctuary spread over about 18 square km, with a botanical garden, a small zoo, a lake and natural forest. It is best known for the spectacled monkey (also called dusky leaf monkey) and has clouded leopards, deer and many bird species, with migratory birds visiting in winter. It is an easy day trip from Agartala and a popular picnic spot.",
    highlights: ["Spectacled monkeys", "Clouded leopard enclosure", "Boating on the lake", "Bird watching in winter"],
    howToReach: "About 25 to 30 km from Agartala near Bishalgarh; buses and taxis available.",
    tips: "Keep food hidden from the monkeys. Mornings are best for birds."
  },
  {
    id: "jampui", name: "Jampui Hills", district: "North Tripura (Kanchanpur)",
    category: "Nature", lat: 24.1833, lng: 92.2833, underrated: true,
    popularity: 0.35, peakHour: 8, spread: 3, open: "06:00", close: "18:00", duration: 240,
    fee: "Free (homestay and guesthouse charges apply)", bestSeason: "October to January",
    tagline: "Tripura's cool highlands, famous for orange orchards and sunrise views.",
    history: "Jampui Hills is the highest range in Tripura, along the border with Mizoram. The hills are home to Mizo and Bru communities, and they are known for orange orchards, the Orange and Tourism Festival held in winter, and the cool climate. Viewpoints at places such as Betlingchhip and Vanghmun give wide views of the Tripura plains and the hills beyond.",
    highlights: ["Sunrise and sunset viewpoints", "Orange orchards in season", "Village life of the Mizo and Bru communities", "Cool weather and cloud views"],
    howToReach: "About 200 km from Agartala via Kumarghat and Kanchanpur. Staying one night is recommended.",
    tips: "Carry a light jacket. Book a homestay in advance in winter. Check any entry rules for the Mizoram border."
  },
  {
    id: "dumboor", name: "Dumboor Lake", district: "Dhalai (Gandacherra)",
    category: "Nature", lat: 23.8667, lng: 91.7667, underrated: true,
    popularity: 0.25, peakHour: 11, spread: 3.5, open: "08:00", close: "16:00", duration: 150,
    fee: "Boat charges (check locally)", bestSeason: "November to February",
    tagline: "A quiet reservoir dotted with green islets and winter birds.",
    history: "Dumboor Lake was formed behind the dam of the Gumti hydroelectric project. The reservoir is scattered with small forested islands and is rich in fish and birds, especially in winter. Close by is Tirthamukh, where the Gumti river begins, and a big fair is held there on Pous Sankranti in January. It is far less visited than the royal palaces, so it stays calm even in peak season.",
    highlights: ["Boat trip between the islets", "Winter bird watching", "Tirthamukh and the Pous Sankranti fair", "Fishing villages around the lake"],
    howToReach: "About 100 km from Agartala via Amarpur or Teliamura and Gandacherra. A taxi or private car is best.",
    tips: "Fix the boat rate before starting. Carry food and water because shops are few."
  },
  {
    id: "pilak", name: "Pilak Archaeological Site", district: "South Tripura (Jolaibari)",
    category: "Heritage", lat: 23.2297, lng: 91.5200, underrated: true,
    popularity: 0.2, peakHour: 11.5, spread: 3, open: "09:00", close: "16:00", duration: 90,
    fee: "Free or nominal (check locally)", bestSeason: "October to March",
    tagline: "Ancient Buddhist and Hindu sculptures in a quiet village setting.",
    history: "Pilak in South Tripura holds the remains of an early medieval site with terracotta plaques and stone sculptures from both Buddhist and Hindu traditions. Finds include images of Avalokiteshvara and other deities, and the site is thought to span roughly the 8th to 12th centuries. It shows how Buddhism and Hinduism lived side by side in this region, and a small museum nearby displays finds from the area.",
    highlights: ["Stone sculptures of Buddhist and Hindu deities", "Terracotta plaques", "Mound remains of old temples", "Village surroundings with rubber plantations"],
    howToReach: "About 100 km from Agartala via Udaipur and Belonia road to Jolaibari. Taxi recommended.",
    tips: "Combine with Tripura Sundari Temple or Devtamura on the same trip."
  },
  {
    id: "devtamura", name: "Devtamura (Chabimura)", district: "Gomati (Amarpur)",
    category: "Heritage", lat: 23.4980, lng: 91.6670, underrated: true,
    popularity: 0.3, peakHour: 10.5, spread: 2.5, open: "08:00", close: "16:00", duration: 150,
    fee: "Boat or guide charges (check locally)", bestSeason: "November to February",
    tagline: "Huge rock carvings of gods on a cliff above the Gumti river.",
    history: "On the steep bank of the Gumti river, large figures of Hindu deities such as Shiva, Durga, Kartikeya and Ganesha are carved into the rock face. The place is also called Chabimura, meaning 'picture hill'. The carvings are believed to be several centuries old. The site is reached by a boat ride through forest-lined river water, which is a big part of the experience.",
    highlights: ["Rock-cut carvings of deities", "Boat ride on the Gumti river", "Forest and river scenery", "Little crowd even on weekends"],
    howToReach: "Near Amarpur, about 75 km from Agartala. Boats start from the nearby river point; ask locally for the current route.",
    tips: "Go early because boats run in daylight only. Wear shoes that can get wet."
  },
  {
    id: "boxanagar", name: "Boxanagar Buddhist Stupa", district: "Sepahijala (Sonamura)",
    category: "Heritage", lat: 23.4700, lng: 91.2100, underrated: true,
    popularity: 0.15, peakHour: 11, spread: 3, open: "08:00", close: "16:00", duration: 60,
    fee: "Free", bestSeason: "October to March",
    tagline: "Quiet Buddhist stupa remains close to the Bangladesh border.",
    history: "Boxanagar has the remains of a Buddhist stupa and monastery from the early medieval period, a reminder of the Buddhist heritage of Tripura and the nearby region. The site is calm and rarely crowded. It lies in a border area, so visitors should carry a photo ID and follow local guidance.",
    highlights: ["Ancient stupa remains", "Peaceful rural setting", "Easy add-on to Neermahal and Sepahijala"],
    howToReach: "Near Sonamura, around 55 to 60 km from Agartala. Taxi recommended.",
    tips: "Carry photo ID because it is a border area. Check access on the day."
  }
];

/* Colours for category banners */
const CATEGORY_STYLE = {
  Heritage:  ["#b5532f", "#e0a63a"],
  Religious: ["#7a2e3a", "#d98b3a"],
  Nature:    ["#1f5a43", "#7fb069"],
  Leisure:   ["#1d5f8a", "#59b3a6"]
};
