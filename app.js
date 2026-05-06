// ============================================================
// STEP 1: Paste your Firebase config here
// Get it from: console.firebase.google.com → Your Project → Project Settings → Your Apps
// ============================================================
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAPsV58_EFwm-oWnoNeeSr80Mg__2CnAc0",
  authDomain: "tripplanner-1e693.firebaseapp.com",
  projectId: "tripplanner-1e693",
  storageBucket: "tripplanner-1e693.firebasestorage.app",
  messagingSenderId: "896682748376",
  appId: "1:896682748376:web:2e683bbf57c0ebe723eaad"
};

// ============================================================
// AIRPORTS DATA
// ============================================================
const AIRPORTS = [
  { code: "LAX", name: "Los Angeles, CA (LAX)" },
  { code: "JFK", name: "New York, NY — JFK (JFK)" },
  { code: "EWR", name: "Newark, NJ (EWR)" },
  { code: "LGA", name: "New York, NY — LaGuardia (LGA)" },
  { code: "ORD", name: "Chicago, IL — O'Hare (ORD)" },
  { code: "MDW", name: "Chicago, IL — Midway (MDW)" },
  { code: "MIA", name: "Miami, FL (MIA)" },
  { code: "FLL", name: "Fort Lauderdale, FL (FLL)" },
  { code: "MCO", name: "Orlando, FL (MCO)" },
  { code: "ATL", name: "Atlanta, GA (ATL)" },
  { code: "DFW", name: "Dallas/Fort Worth, TX (DFW)" },
  { code: "IAH", name: "Houston, TX — Intercontinental (IAH)" },
  { code: "LAS", name: "Las Vegas, NV (LAS)" },
  { code: "SFO", name: "San Francisco, CA (SFO)" },
  { code: "SJC", name: "San Jose, CA (SJC)" },
  { code: "SEA", name: "Seattle, WA (SEA)" },
  { code: "DEN", name: "Denver, CO (DEN)" },
  { code: "BOS", name: "Boston, MA (BOS)" },
  { code: "PHX", name: "Phoenix, AZ (PHX)" },
  { code: "MSP", name: "Minneapolis, MN (MSP)" },
  { code: "DTW", name: "Detroit, MI (DTW)" },
  { code: "PHL", name: "Philadelphia, PA (PHL)" },
  { code: "CLT", name: "Charlotte, NC (CLT)" },
  { code: "SLC", name: "Salt Lake City, UT (SLC)" },
  { code: "MSY", name: "New Orleans, LA (MSY)" },
  { code: "PDX", name: "Portland, OR (PDX)" },
  { code: "BWI", name: "Baltimore, MD (BWI)" },
  { code: "IAD", name: "Washington D.C. — Dulles (IAD)" },
  { code: "DCA", name: "Washington D.C. — Reagan (DCA)" },
  { code: "RDU", name: "Raleigh-Durham, NC (RDU)" },
  { code: "TPA", name: "Tampa, FL (TPA)" },
  { code: "AUS", name: "Austin, TX (AUS)" },
  { code: "SAN", name: "San Diego, CA (SAN)" },
  { code: "OAK", name: "Oakland, CA (OAK)" },
  { code: "SMF", name: "Sacramento, CA (SMF)" },
  { code: "HNL", name: "Honolulu, HI (HNL)" },
  { code: "BUR", name: "Burbank, CA (BUR)" },
  { code: "LGB", name: "Long Beach, CA (LGB)" },
  { code: "ONT", name: "Ontario, CA (ONT)" },
  { code: "SNA", name: "Orange County, CA (SNA)" }
];

// ============================================================
// DESTINATIONS DATA — All 25 destinations with full details
// ============================================================
const DESTINATIONS = [
  {
    id: "cancun-mexico",
    name: "Cancún",
    country: "Mexico",
    airportCode: "CUN",
    flag: "🇲🇽",
    gradient: "linear-gradient(135deg, #00b4d8, #0077b6)",
    description: "Mexico's ultimate party-meets-paradise destination on the turquoise Caribbean coast. Pristine white-sand beaches by day, legendary nightlife on the Hotel Zone strip by night.",
    climate: "Tropical",
    language: "Spanish",
    currency: "Mexican Peso (MXN) — $1 USD ≈ 17 MXN",
    bestTime: "December – April",
    activities: ["beach", "nightlife", "water", "food"],
    vibe: "Party paradise",
    hotelRange: { budget: 45, mid: 130, luxury: 450 },
    dailyBudget: { budget: 60, mid: 140, luxury: 320 },
    thingsToDo: [
      "Swim in the cenotes of Ik Kil or Dos Ojos",
      "Day trip to the Mayan ruins of Chichén Itzá",
      "Party at Coco Bongo or Mandala Beach Club",
      "Snorkel or dive Mesoamerican Barrier Reef",
      "Explore Isla Mujeres by golf cart",
      "Visit Xcaret eco-archaeological park",
      "Jet ski or parasail on Nichupté Lagoon",
      "Catch sunset at Punta Cancún"
    ],
    foodMustTry: [
      "Fish tacos al pastor",
      "Cochinita pibil (slow-roasted pork)",
      "Marquesitas (crispy crepes with cheese & Nutella)",
      "Ceviche with tostadas",
      "Micheladas on the beach"
    ],
    tips: [
      "Book hotels in the Hotel Zone for beach access; downtown (Centro) is cheaper and more authentic",
      "Hurricane season runs June–November — prices drop but weather is riskier",
      "Rental cars are optional — ADO buses and colectivos connect everywhere cheaply"
    ],
    specificBeaches: [
      { name: "Playa Delfines", description: "Free public beach at the southern tip of the Hotel Zone — calm, beautiful, no vendors", tip: "Free parking, arrive early for a spot" },
      { name: "Playa Norte (Isla Mujeres)", description: "Calm turquoise shallows perfect for wading — consistently ranked among world's best", tip: "Take the ferry from Puerto Juárez ($5 each way, 20 min)" }
    ],
    specificClubs: [
      { name: "Coco Bongo", entryPrice: "$65–85", vibe: "Acrobat + tribute show dance club — over-the-top spectacle", tip: "Buy tickets online to save $15–20; includes drinks" },
      { name: "Mandala Beach Club", entryPrice: "$20 daytime", vibe: "Rooftop pool party vibe, EDM and reggaeton", tip: "Day pass includes pool access and drink credits" },
      { name: "La Vaquita", entryPrice: "Free before midnight", vibe: "Budget-friendly party bar, great crowd and cheap drinks", tip: "$5 drink deals all night if you arrive early" }
    ],
    specificRestaurants: [
      { name: "El Fish Fritanga", mustOrder: "Fish tacos (grilled or fried)", avgCost: "$3–5 per taco", vibe: "Casual street-food counter, locals only" },
      { name: "Lorenzillo's", mustOrder: "Caribbean lobster", avgCost: "$45–70 per person", vibe: "Upscale waterfront, great for a special dinner" },
      { name: "Pedro's Tacos", mustOrder: "4-taco combo plate", avgCost: "$8 per person", vibe: "Street stand near downtown, cash only" }
    ],
    specificActivities: [
      { name: "Cenote Ik Kil", cost: "$25 per person", duration: "2–3 hours", tip: "Get there at 9am before tour buses; bring a camera" },
      { name: "Chichen Itza Guided Tour", cost: "$65–90 per person", duration: "Full day", tip: "Book a private guide — worth the extra $20 for the context" },
      { name: "Xcaret Park", cost: "$110–130 all-inclusive", duration: "Full day", tip: "Book online 48 hrs ahead for the best price" },
      { name: "Snorkeling Tour (Reef)", cost: "$35–55 per person", duration: "3 hours", tip: "Morning tours have the clearest water" }
    ],
    drinkPrices: { localBeer: "$2–4", cocktail: "$7–14", water: "$1–2" },
    foodPrices: { streetFood: "$2–6", midRestaurant: "$12–22", niceRestaurant: "$35–70" },
    seasonalPricing: {
      peak: { months: "Dec–Feb", note: "Highest prices, book 3+ months ahead", multiplier: 1.5 },
      shoulder: { months: "Mar–Apr, Oct–Nov", note: "Best value with great weather", multiplier: 1.0 },
      off: { months: "May–Sep", note: "Cheapest but hurricane risk Jun–Oct", multiplier: 0.7 }
    }
  },
  {
    id: "cabo-san-lucas",
    name: "Cabo San Lucas",
    country: "Mexico",
    airportCode: "SJD",
    flag: "🇲🇽",
    gradient: "linear-gradient(135deg, #f9c74f, #f8961e)",
    description: "Desert meets the sea at the dramatic tip of Baja California, where Pacific swells collide with the tranquil Sea of Cortez. Think stunning rock arches, world-class sportfishing, and an electric marina bar scene.",
    climate: "Arid/Desert",
    language: "Spanish",
    currency: "Mexican Peso (MXN) — $1 USD ≈ 17 MXN",
    bestTime: "October – June",
    activities: ["beach", "nightlife", "water", "food"],
    vibe: "Desert party meets ocean",
    hotelRange: { budget: 60, mid: 180, luxury: 700 },
    dailyBudget: { budget: 80, mid: 180, luxury: 400 },
    thingsToDo: [
      "Sail to El Arco (the natural rock arch) at Land's End",
      "Whale watching (Jan–March) in the Sea of Cortez",
      "Bar-hop the Marina strip and Medano Beach clubs",
      "Deep-sea fishing for marlin and dorado",
      "ATV or camel rides through the Baja desert",
      "Day trip to Todos Santos, a bohemian art town",
      "Snorkeling at Lover's Beach (boat access only)",
      "Party at Squid Roe or Nowhere Bar"
    ],
    foodMustTry: [
      "Baja fish tacos (deep-fried, cabbage, crema)",
      "Lobster Puerto Nuevo style with butter and beans",
      "Fresh ceviche from the marina market stalls",
      "Churros with chocolate dipping sauce",
      "Margaritas with Damiana liqueur (local specialty)"
    ],
    tips: [
      "Medano Beach is the only swimmable beach in Cabo — most others have strong Pacific surf",
      "USD is widely accepted at resorts; pesos get better rates at local spots",
      "Spring Break (March) is insanely crowded — go October or November for a sweet spot"
    ],
    specificBeaches: [
      { name: "Medano Beach", description: "The only calm, swimmable beach in Cabo — lined with beach clubs and water toys", tip: "Rent a jet ski ($60/30 min) or book a banana boat ride" },
      { name: "Lover's Beach", description: "Secluded cove accessible only by water taxi, stunning sea arch backdrop", tip: "Water taxi from Cabo marina runs ~$20 round trip" }
    ],
    specificClubs: [
      { name: "Squid Roe", entryPrice: "Free–$20", vibe: "Multi-level party bar, dance floors and balcony shots", tip: "Gets wild after midnight, classic Cabo experience" },
      { name: "Nowhere Bar", entryPrice: "Free", vibe: "Sports bar meets beach bar, great crowd on the marina strip", tip: "Happy hour 4–7pm with $3 beers" },
      { name: "Cabo Wabo Cantina", entryPrice: "Free", vibe: "Sammy Hagar's bar — rock music, huge margaritas, always packed", tip: "Live music most nights, no cover" }
    ],
    specificRestaurants: [
      { name: "Mariscos El Callejón", mustOrder: "Aguachile negro and fresh oysters", avgCost: "$15–25 per person", vibe: "Casual local seafood, outdoor tables, cash only" },
      { name: "The Office on the Beach", mustOrder: "Fish tacos and house margarita", avgCost: "$20–35 per person", vibe: "Seats in the sand, tables right on Medano Beach" },
      { name: "Mi Casa Restaurant", mustOrder: "Sopa de lima and cochinita pibil", avgCost: "$25–40 per person", vibe: "Upscale courtyard Mexican, romantic setting" }
    ],
    specificActivities: [
      { name: "El Arco Sailing Tour", cost: "$45–65 per person", duration: "2–3 hours", tip: "Sunset tours sell out — book 2 days ahead" },
      { name: "Whale Watching Tour (Jan–Mar)", cost: "$55–85 per person", duration: "3 hours", tip: "Morning departures have the best whale activity" },
      { name: "ATV Desert Tour", cost: "$70–100 per person", duration: "3 hours", tip: "Includes a stop at a local ranch and tequila tasting" },
      { name: "Deep-Sea Fishing Charter", cost: "$150–250 per person", duration: "Full day (8 hrs)", tip: "Split the cost — most boats hold 6 people" }
    ],
    drinkPrices: { localBeer: "$3–5", cocktail: "$9–16", water: "$1–2" },
    foodPrices: { streetFood: "$3–7", midRestaurant: "$18–35", niceRestaurant: "$50–90" },
    seasonalPricing: {
      peak: { months: "Dec–Jan, Mar (Spring Break)", note: "Packed and expensive — book months ahead", multiplier: 1.5 },
      shoulder: { months: "Oct–Nov, Apr–May", note: "Ideal weather, 20–30% cheaper", multiplier: 1.0 },
      off: { months: "Jun–Sep", note: "Cheapest rates, hot and humid", multiplier: 0.7 }
    }
  },
  {
    id: "tulum-mexico",
    name: "Tulum",
    country: "Mexico",
    airportCode: "CUN",
    flag: "🇲🇽",
    gradient: "linear-gradient(135deg, #52b788, #1b4332)",
    description: "Instagram's favorite jungle paradise — Mayan ruins perched above turquoise Caribbean waters, boutique eco-hotels hidden in the jungle, and cenote swimming holes that look straight out of a dream.",
    climate: "Tropical",
    language: "Spanish",
    currency: "Mexican Peso (MXN) — $1 USD ≈ 17 MXN",
    bestTime: "November – April",
    activities: ["beach", "culture", "food", "water"],
    vibe: "Boho jungle vibes",
    hotelRange: { budget: 40, mid: 160, luxury: 600 },
    dailyBudget: { budget: 70, mid: 170, luxury: 380 },
    thingsToDo: [
      "Explore the clifftop Mayan ruins of Tulum",
      "Swim in Gran Cenote or Cenote Dos Ojos",
      "Bike down the beach road between restaurants and beach clubs",
      "Yoga or wellness retreat in the Tulum jungle",
      "Day trip to the Sian Ka'an Biosphere Reserve",
      "Explore Cobá ruins and climb the pyramid",
      "Visit the underground river at Rio Secreto",
      "Sunset cocktails at Gitano or Papaya Playa Project"
    ],
    foodMustTry: [
      "Aguachile (raw shrimp in spicy citrus)",
      "Birria tacos with consommé for dipping",
      "Fresh tropical fruit bowls from street carts",
      "Wood-fired Neapolitan pizza (surprisingly amazing here)",
      "Mezcal cocktails with hibiscus and chili rim"
    ],
    tips: [
      "Rent bikes or a scooter — Tulum town vs beach zone are 3km apart and taxis are pricey",
      "Book beach clubs in advance; free beach access is disappearing fast",
      "The new Tulum International Airport (TQO) is opening — check if flights go direct now"
    ],
    specificBeaches: [
      { name: "Playa Paraíso (Tulum Ruins Beach)", description: "Stunning turquoise water below the clifftop ruins — most photogenic spot in Tulum", tip: "Access via the ruins ($20 entry); arrive at 8am to beat the crowds" },
      { name: "Playa Akumal", description: "Calm bay famous for swimming with wild sea turtles", tip: "30 min north of Tulum; bring your own snorkel to avoid overpriced rentals" }
    ],
    specificClubs: [
      { name: "Papaya Playa Project", entryPrice: "$20–40", vibe: "Beach bonfire club, world-class DJs, barefoot dancing in the sand", tip: "Full moon parties are legendary — check their calendar" },
      { name: "Gitano Jungle", entryPrice: "No cover, $15+ cocktails", vibe: "Candlelit mezcal garden in the jungle, intimate and mystical", tip: "Arrive at 8pm for dinner; transforms into a club after 11pm" },
      { name: "Taboo Beach Club", entryPrice: "$30–50 (includes credit)", vibe: "Upscale beach club, day-to-night, fire dancers at sunset", tip: "Reserve a daybed online — fills up by 11am on weekends" }
    ],
    specificRestaurants: [
      { name: "El Camello Jr.", mustOrder: "Grilled fish and ceviche platter", avgCost: "$10–18 per person", vibe: "Local institution, humble setting, incredible fresh seafood" },
      { name: "La Nave", mustOrder: "Wood-fired pizza margherita", avgCost: "$12–20 per person", vibe: "Italian-run, open-air, on the town strip" },
      { name: "Hartwood", mustOrder: "Chef's daily wood-fired protein", avgCost: "$45–70 per person", vibe: "No electricity, all local ingredients — reservation required weeks ahead" }
    ],
    specificActivities: [
      { name: "Gran Cenote Snorkeling", cost: "$18 entry + $10 gear rental", duration: "2–3 hours", tip: "Bring reef-safe sunscreen only — they check at the gate" },
      { name: "Cenote Dos Ojos Cave Dive", cost: "$50–70 per person", duration: "3 hours", tip: "One of the world's best cavern dives — guided only" },
      { name: "Sian Ka'an Biosphere Tour", cost: "$85–120 per person", duration: "Full day", tip: "Boat through ancient Maya channels — book at least 2 days ahead" },
      { name: "Cobá Ruins + Jungle Bike", cost: "$10 entry + $5 bike rental", duration: "Half day", tip: "Cobá pyramid (47m) still allows climbing — may change, go soon" }
    ],
    drinkPrices: { localBeer: "$3–5", cocktail: "$12–20", water: "$1–2" },
    foodPrices: { streetFood: "$3–7", midRestaurant: "$15–28", niceRestaurant: "$45–80" },
    seasonalPricing: {
      peak: { months: "Dec–Feb", note: "Most expensive, very crowded, book way ahead", multiplier: 1.5 },
      shoulder: { months: "Mar–Apr, Oct–Nov", note: "Great weather, slightly lower prices", multiplier: 1.0 },
      off: { months: "May–Sep", note: "Hot, humid, cheaper — rainy afternoons common", multiplier: 0.7 }
    }
  },
  {
    id: "puerto-rico-san-juan",
    name: "Puerto Rico / San Juan",
    country: "Puerto Rico (US Territory)",
    airportCode: "SJU",
    flag: "🇵🇷",
    gradient: "linear-gradient(135deg, #e63946, #1d3557)",
    description: "No passport required for US citizens — just sunshine, salsa, and some of the best rum in the world. Old San Juan's colorful colonial streets and Condado's beach-club scene make this an unbeatable combo.",
    climate: "Tropical",
    language: "Spanish & English",
    currency: "US Dollar (USD)",
    bestTime: "January – June",
    activities: ["beach", "nightlife", "culture", "food"],
    vibe: "Tropical US island",
    hotelRange: { budget: 80, mid: 200, luxury: 550 },
    dailyBudget: { budget: 90, mid: 200, luxury: 420 },
    thingsToDo: [
      "Wander the cobblestone streets of Old San Juan",
      "Tour El Morro and San Cristóbal fortresses",
      "Kayak the bioluminescent Mosquito Bay on Vieques (world's brightest bio bay)",
      "Beach-hop from Condado to Luquillo to Flamenco Beach (Culebra)",
      "Hike El Yunque — the only tropical rainforest in the US National Forest System",
      "Bar crawl through La Placita de Santurce on a Thursday night",
      "Try world-class cocktails at La Factoria",
      "Surf at Rincon on the west coast"
    ],
    foodMustTry: [
      "Mofongo (mashed plantains stuffed with seafood or meat)",
      "Lechón (whole-roasted suckling pig) on the Pork Highway (Rte 184)",
      "Tostones with garlic dipping sauce",
      "Alcapurrias (yuca and plantain fritters)",
      "Piña colada — it was invented here at the Caribe Hilton"
    ],
    tips: [
      "No passport needed for US citizens — just a flight",
      "Rent a car to explore beyond San Juan; public transport is limited outside the city",
      "Stay in Condado for beaches, Old San Juan for charm, or Miramar for a local vibe"
    ],
    specificBeaches: [
      { name: "Flamenco Beach (Culebra)", description: "Consistently rated one of the world's top beaches — horseshoe bay, crystal clear water", tip: "Take the ferry from Ceiba ($4.50 each way, 1 hr); book early return trip" },
      { name: "Luquillo Beach", description: "Long, palm-lined public beach east of San Juan — calm, clean, great food kiosks", tip: "$5 parking, kiosks sell alcapurrias and cold Medalla beer" }
    ],
    specificClubs: [
      { name: "La Factoria", entryPrice: "No cover", vibe: "Speakeasy-style multiple bars in one — best craft cocktails in PR", tip: "Find the hidden room through the bookshelf — it's real" },
      { name: "La Placita de Santurce", entryPrice: "No cover", vibe: "Outdoor plaza bar crawl every Thursday and Friday night — all locals", tip: "Grab $2 rum and coke from street vendors, mingle on the plaza" },
      { name: "El Batey", entryPrice: "No cover", vibe: "Legendary dive bar in Old San Juan with walls covered in graffiti and memories", tip: "Cash only, $3 beers, jukebox classics — open until 4am" }
    ],
    specificRestaurants: [
      { name: "El Jibarito", mustOrder: "Mofongo relleno (stuffed with shrimp)", avgCost: "$15–22 per person", vibe: "Old San Juan institution, homestyle Puerto Rican, always packed" },
      { name: "Lechonera Los Pinos", mustOrder: "Lechón (whole pig)", avgCost: "$10–15 per person", vibe: "Roadside lechonera on the Pork Highway in Guavate — cash only, line expected" },
      { name: "Marisquería Atlántica", mustOrder: "Whole snapper and coconut shrimp", avgCost: "$25–40 per person", vibe: "Upscale seafood in Condado, open-air terrace" }
    ],
    specificActivities: [
      { name: "El Yunque Rainforest Hike", cost: "$2 reservation fee", duration: "Half day", tip: "Reserve timed entry online — fills up fast; bring rain gear" },
      { name: "Bioluminescent Bay Kayak (Vieques)", cost: "$45–65 per person", duration: "2 hours", tip: "Mosquito Bay is the world's brightest bio bay; no-moon nights are best" },
      { name: "El Morro Fortress Tour", cost: "$10 per person", duration: "2 hours", tip: "Get there at 9am; kite flyers on the lawn make for great photos" },
      { name: "Culebra Ferry + Flamenco Beach Day", cost: "$9 round trip ferry + $5 parking", duration: "Full day", tip: "Pack your own food — beach kiosks are limited and pricey" }
    ],
    drinkPrices: { localBeer: "$3–5", cocktail: "$10–16", water: "$1–2" },
    foodPrices: { streetFood: "$3–8", midRestaurant: "$15–28", niceRestaurant: "$40–70" },
    seasonalPricing: {
      peak: { months: "Dec–Apr", note: "Best weather but most expensive; book early", multiplier: 1.4 },
      shoulder: { months: "May–Jun, Nov", note: "Good value and warm weather", multiplier: 1.0 },
      off: { months: "Jul–Oct", note: "Hurricane season — cheaper but some risk", multiplier: 0.7 }
    }
  },
  {
    id: "jamaica-montego-bay",
    name: "Jamaica / Montego Bay",
    country: "Jamaica",
    airportCode: "MBJ",
    flag: "🇯🇲",
    gradient: "linear-gradient(135deg, #228b22, #f9c74f)",
    description: "Reggae rhythms, Blue Mountains coffee, and beach bars where the rum punch flows freely. Jamaica's laid-back energy is infectious — whether you're cliff-jumping in Negril or dancing at a beach party.",
    climate: "Tropical",
    language: "English (Jamaican Patois)",
    currency: "Jamaican Dollar (JMD) — $1 USD ≈ 157 JMD",
    bestTime: "December – April",
    activities: ["beach", "nightlife", "water", "culture"],
    vibe: "Irie island vibes",
    hotelRange: { budget: 50, mid: 140, luxury: 500 },
    dailyBudget: { budget: 65, mid: 150, luxury: 350 },
    thingsToDo: [
      "Cliff jump at Rick's Café in Negril (7-mile beach)",
      "Raft down the Martha Brae or White River",
      "Zip-line through the rainforest canopy at Chukka Adventure",
      "Visit Bob Marley's birthplace at Nine Mile, St. Ann",
      "Snorkel Montego Bay Marine Park",
      "Explore the Blue Mountains and coffee plantations",
      "Party at Margaritaville Montego Bay",
      "Day trip to Dunn's River Falls — iconic terraced waterfall"
    ],
    foodMustTry: [
      "Jerk chicken from a roadside drum smoker",
      "Scotch bonnet pepper sauce on everything",
      "Ackee and saltfish (the national dish)",
      "Plantain chips and festival (sweet fried dough)",
      "Blue Mountain coffee — some of the finest in the world"
    ],
    tips: [
      "All-inclusive resorts in Negril or Montego Bay are great value and include drinks",
      "Negotiate taxi prices before getting in — meters are rare",
      "Stick to tourist areas at night; ask your hotel about safe zones"
    ],
    specificBeaches: [
      { name: "Seven Mile Beach (Negril)", description: "Iconic long stretch of white sand — calm, clear, legendary for sunsets", tip: "Non-hotel sections are free; walk past the resorts to find quiet spots" },
      { name: "Doctor's Cave Beach (Montego Bay)", description: "Historic bathing beach in a protected cove, crystal clear water", tip: "$6 entry, includes beach chairs — cleaner and safer than public beaches" }
    ],
    specificClubs: [
      { name: "Rick's Café (Negril)", entryPrice: "No cover", vibe: "Cliff-jumping bar at sunset — one of the Caribbean's great scenes", tip: "Cliff jumping is free; shows at 6pm when divers perform" },
      { name: "Margaritaville (MoBay)", entryPrice: "Free–$15", vibe: "Beach party bar with waterslides, trampolines, and a watersports platform", tip: "Friday nights are the best for live entertainment" },
      { name: "Pier 1 (Montego Bay)", entryPrice: "$10–15", vibe: "Disco over the water, huge dance floor, reggae and dancehall nights", tip: "Friday and Saturday nights only; opens at 10pm" }
    ],
    specificRestaurants: [
      { name: "Scotchies (Montego Bay)", mustOrder: "Jerk chicken and jerk pork with festival", avgCost: "$8–15 per person", vibe: "Open-air roadside grill, locals and tourists united by great jerk" },
      { name: "Miss T's Kitchen", mustOrder: "Ackee and saltfish breakfast", avgCost: "$12–20 per person", vibe: "Homestyle Jamaican, downtown MoBay, beloved by locals" },
      { name: "The Pelican (Montego Bay)", mustOrder: "Curried goat and rice and peas", avgCost: "$18–30 per person", vibe: "Classic Jamaican dining since 1966, beloved institution" }
    ],
    specificActivities: [
      { name: "Dunn's River Falls Climb", cost: "$20 per person", duration: "2 hours", tip: "Go at 9am — by noon it's wall-to-wall tour groups" },
      { name: "Chukka White River Zip-line", cost: "$79 per person", duration: "3 hours", tip: "Combo packages with tubing cost $99 — worth the extra" },
      { name: "Martha Brae River Rafting", cost: "$32 per person", duration: "1.5 hours", tip: "Couples rafting is hugely romantic; bamboo raft holds two" },
      { name: "Blue Mountains Coffee Tour", cost: "$60–80 per person", duration: "Full day", tip: "Departs Kingston; Mavis Bank or Jablum farm tours are the best" }
    ],
    drinkPrices: { localBeer: "$2–4", cocktail: "$6–12", water: "$1–2" },
    foodPrices: { streetFood: "$3–7", midRestaurant: "$12–22", niceRestaurant: "$30–55" },
    seasonalPricing: {
      peak: { months: "Dec–Apr", note: "Dry season, best weather, higher prices", multiplier: 1.4 },
      shoulder: { months: "May, Nov", note: "Good weather, decent value", multiplier: 1.0 },
      off: { months: "Jun–Oct", note: "Rainy season, cheapest all-inclusive rates", multiplier: 0.65 }
    }
  },
  {
    id: "aruba",
    name: "Aruba",
    country: "Aruba (Kingdom of the Netherlands)",
    airportCode: "AUA",
    flag: "🇦🇼",
    gradient: "linear-gradient(135deg, #48cae4, #ade8f4)",
    description: "Sitting outside the hurricane belt, Aruba offers 365 days of guaranteed sunshine, picture-perfect white-sand beaches, and trade winds that keep the heat perfectly comfortable. Eagle Beach rivals any in the world.",
    climate: "Semi-arid (sunny year-round)",
    language: "Papiamento, Dutch & English",
    currency: "Aruban Florin (AWG) — $1 USD ≈ 1.79 AWG",
    bestTime: "Any time of year",
    activities: ["beach", "water", "nightlife", "food"],
    vibe: "Sunshine guaranteed",
    hotelRange: { budget: 90, mid: 220, luxury: 650 },
    dailyBudget: { budget: 100, mid: 220, luxury: 450 },
    thingsToDo: [
      "Spend a day at Eagle Beach (consistently rated world's best)",
      "Rent a UTV to explore the rugged Arikok National Park",
      "Snorkeling the Antilla shipwreck (Caribbean's largest)",
      "Sunset sail with cocktails and a live band",
      "Explore the California Lighthouse and Natural Pool",
      "Flamingo beach on Renaissance Island (hotel guests only)",
      "Kitesurfing at Aruba's windy north coast beaches",
      "Bar crawl along Palm Beach strip"
    ],
    foodMustTry: [
      "Keshi Yena (baked Gouda stuffed with spiced chicken or meat)",
      "Fresh-grilled wahoo at a beachside restaurant",
      "Pastechi (flaky pastry stuffed with cheese or meat)",
      "Aruba Ariba cocktail (the local signature rum drink)",
      "Pan bati pancakes with local stew"
    ],
    tips: [
      "No hurricane worries — Aruba is 15° north of the hurricane belt",
      "USD is widely accepted everywhere; florin is the official currency",
      "Rent a UTV or car — the national park and north coast are worth it"
    ],
    specificBeaches: [
      { name: "Eagle Beach", description: "Wide, uncrowded, powder-soft white sand — consistently rated among the world's top 5 beaches", tip: "Free public access; low-rise resorts mean no shadowing; best in early morning" },
      { name: "Baby Beach (San Nicolas)", description: "Shallow lagoon at the island's southern tip, crystal clear, perfectly calm for families", tip: "40-min drive from hotels but completely worth it; snorkel gear optional" }
    ],
    specificClubs: [
      { name: "MooMba Beach Bar & Restaurant", entryPrice: "No cover", vibe: "Fun beach bar on Palm Beach, live music, fire-eaters on weekends", tip: "Saturday night parties are the best — get there by 9pm" },
      { name: "Nikky Beach Aruba", entryPrice: "$30–50 daytime", vibe: "Upscale beach club day party, DJs, bottle service, beautiful crowd", tip: "Day pass includes a drink credit and lounge chair" },
      { name: "Gusto Beach", entryPrice: "No cover evenings", vibe: "Casual Palm Beach strip bar, live reggae and soca, great local vibe", tip: "Happy hour 5–7pm with $4 cocktails" }
    ],
    specificRestaurants: [
      { name: "Zeerovers Fish Shack (Savaneta)", mustOrder: "Fresh fried fish and shrimp by the piece", avgCost: "$8–15 per person", vibe: "No-frills fishermen's shack where locals eat — extraordinary freshness" },
      { name: "Gasparito Restaurant", mustOrder: "Keshi Yena (traditional stuffed Gouda)", avgCost: "$30–50 per person", vibe: "In a 17th-century cunucu house, romantic and authentic Aruban" },
      { name: "Flying Fishbone", mustOrder: "Whole grilled wahoo with garlic butter", avgCost: "$35–55 per person", vibe: "Tables literally in the water at the edge of the sea — unforgettable" }
    ],
    specificActivities: [
      { name: "Antilla Shipwreck Snorkel/Dive", cost: "$45–80 per person", duration: "2 hours", tip: "Caribbean's largest shipwreck; snorkelers can see top sections in 3m of water" },
      { name: "UTV Arikok National Park Tour", cost: "$80–120 per person", duration: "3–4 hours", tip: "Self-guided with a map; go early before the midday heat" },
      { name: "Sunset Sail with Open Bar", cost: "$55–75 per person", duration: "2 hours", tip: "Jolly Pirates catamaran offers the best value — includes snorkel stop" },
      { name: "Kitesurfing Lesson (Aruba Kitesurfing)", cost: "$75 per person (2-hr beginner)", duration: "2 hours", tip: "Aruba's trade winds blow nearly every day — ideal conditions year-round" }
    ],
    drinkPrices: { localBeer: "$3–5", cocktail: "$10–16", water: "$2–3" },
    foodPrices: { streetFood: "$5–10", midRestaurant: "$20–35", niceRestaurant: "$45–80" },
    seasonalPricing: {
      peak: { months: "Dec–Apr", note: "Highest prices but reliably gorgeous weather", multiplier: 1.4 },
      shoulder: { months: "May, Nov", note: "Slightly cheaper, still great weather", multiplier: 1.0 },
      off: { months: "Jun–Oct", note: "Best deals — Aruba has almost no rain year-round anyway", multiplier: 0.75 }
    }
  },
  {
    id: "punta-cana-dr",
    name: "Punta Cana",
    country: "Dominican Republic",
    airportCode: "PUJ",
    flag: "🇩🇴",
    gradient: "linear-gradient(135deg, #06d6a0, #118ab2)",
    description: "The king of all-inclusive Caribbean resorts — vast stretches of palm-lined beach, crystal-clear warm water, and sprawling resort complexes where everything is covered. The value here is unbeatable.",
    climate: "Tropical",
    language: "Spanish",
    currency: "Dominican Peso (DOP) — $1 USD ≈ 59 DOP",
    bestTime: "December – April",
    activities: ["beach", "nightlife", "water", "food"],
    vibe: "All-inclusive king",
    hotelRange: { budget: 80, mid: 180, luxury: 550 },
    dailyBudget: { budget: 50, mid: 120, luxury: 280 },
    thingsToDo: [
      "Lounge on Bávaro Beach — one of the world's longest and most beautiful",
      "Day trip to Saona Island by speedboat and catamaran",
      "Zip-line over a cenote at Scape Park",
      "Buggying through sugar cane fields and jungle",
      "Kitesurfing at Cabarete on the north coast",
      "Swim with sharks and stingrays at Marinarium",
      "Take a dune buggy to an off-road cenote",
      "Night out at Imagine (a club built inside a cave)"
    ],
    foodMustTry: [
      "La bandera Dominicana (rice, red beans, and meat — the national plate)",
      "Sancocho (hearty seven-meat stew)",
      "Tostones (twice-fried plantains) with dipping sauces",
      "Fresh-caught langostinos (Caribbean prawns)",
      "Mamajuana (rum, red wine, and honey infused with roots)"
    ],
    tips: [
      "Book all-inclusive — it's the best value; food outside resorts can be inconsistent",
      "Haggle hard for excursions booked outside your resort",
      "Exchange USD for pesos at a banco — resort exchange rates are terrible"
    ],
    specificBeaches: [
      { name: "Bávaro Beach", description: "22-mile stretch of perfect palm-lined white sand — the reason everyone comes here", tip: "Non-resort public access at El Cortecito area — no fee required" },
      { name: "Saona Island Beach", description: "Remote island with turquoise lagoon, starfish, and pristine sand — postcard perfect", tip: "Day trip from Punta Cana, book as an excursion ($65–90 incl. catamaran)" }
    ],
    specificClubs: [
      { name: "Imagine Club", entryPrice: "$20–30", vibe: "Built inside a natural cave system — genuinely one of the world's most unique clubs", tip: "Show starts around 11pm with live acrobatics; takes 20 min to reach from most resorts" },
      { name: "Coco Bongo Punta Cana", entryPrice: "$55–75", vibe: "Tribute shows, acrobats, and open bar — sister to the Cancun original", tip: "Book online for a significant discount; hotel shuttles run nightly" },
      { name: "Capitan Cook Beach Club", entryPrice: "Free–$10", vibe: "Local beach bar at El Cortecito, open-air, cheap drinks, real Dominican vibe", tip: "Best for a local night out away from the resort bubble" }
    ],
    specificRestaurants: [
      { name: "Restaurant El Pescador", mustOrder: "Grilled langosta (lobster)", avgCost: "$25–50 per person", vibe: "Waterfront seafood in El Cortecito, no frills but excellent" },
      { name: "La Yola (Punta Cana Resort)", mustOrder: "Caribbean ceviche and whole fish", avgCost: "$40–65 per person", vibe: "Stunning overwater restaurant on a dock — worth splurging" },
      { name: "Playa Bávaro Local Food Stalls", mustOrder: "Chicharrón de pollo and tostones", avgCost: "$5–10 per person", vibe: "Street food at the public beach — pay in pesos for best prices" }
    ],
    specificActivities: [
      { name: "Saona Island Catamaran Day Trip", cost: "$65–90 per person", duration: "Full day", tip: "Includes open bar on the boat; go with a local operator to save 20%" },
      { name: "Scape Park Zip-line + Cenote", cost: "$85–110 per person", duration: "4–5 hours", tip: "Book combo packages online — individual activities cost 30% more at the gate" },
      { name: "Dune Buggy Adventure", cost: "$65–85 per person", duration: "3 hours", tip: "Includes a cenote swim stop and a local village visit — great fun" },
      { name: "Marinarium Swim with Sharks", cost: "$75 per person", duration: "2.5 hours", tip: "Nurse sharks only — they're harmless; kids love it" }
    ],
    drinkPrices: { localBeer: "$1–3", cocktail: "$5–10", water: "$1–2" },
    foodPrices: { streetFood: "$2–6", midRestaurant: "$12–25", niceRestaurant: "$35–65" },
    seasonalPricing: {
      peak: { months: "Dec–Apr", note: "Best weather, highest rates — all-inclusive book out fast", multiplier: 1.4 },
      shoulder: { months: "May–Jun, Nov", note: "Good value and still warm; occasional short showers", multiplier: 1.0 },
      off: { months: "Jul–Oct", note: "Rainy season with great discounts — still hot", multiplier: 0.65 }
    }
  },
  {
    id: "costa-rica-san-jose",
    name: "Costa Rica",
    country: "Costa Rica",
    airportCode: "SJO",
    flag: "🇨🇷",
    gradient: "linear-gradient(135deg, #2d6a4f, #52b788)",
    description: "Pura Vida! Costa Rica packs insane biodiversity — misty cloud forests, active volcanoes, sea turtle nesting beaches, and world-class surf — all in a country the size of West Virginia.",
    climate: "Tropical (rainy/dry season)",
    language: "Spanish",
    currency: "Costa Rican Colón (CRC) — $1 USD ≈ 530 CRC",
    bestTime: "December – April (dry season)",
    activities: ["hiking", "water", "beach", "food"],
    vibe: "Pura vida adventure",
    hotelRange: { budget: 35, mid: 120, luxury: 450 },
    dailyBudget: { budget: 60, mid: 130, luxury: 300 },
    thingsToDo: [
      "Zip-line and hanging bridges in Monteverde Cloud Forest",
      "See Arenal Volcano and soak in La Fortuna hot springs",
      "Surf lessons at Tamarindo, Nosara, or Dominical",
      "White-water rafting on the Pacuare River",
      "Spot sloths and monkeys in Manuel Antonio National Park",
      "Night jungle tour to see frogs, snakes, and insects",
      "Sea turtle nesting tours at Tortuguero (July–Oct)",
      "Kayak through the mangrove channels of the Osa Peninsula"
    ],
    foodMustTry: [
      "Gallo pinto (rice and black beans — the national breakfast)",
      "Casado lunch plate with rice, beans, plantains, and meat",
      "Ceviche tico-style with Lizano sauce",
      "Fresh tropical fruit juices (cas, tamarind, guanabana)",
      "Chifrijo (rice, beans, chicharrón, pico de gallo in a bowl)"
    ],
    tips: [
      "Rent a 4x4 — many roads to best beaches and parks are unpaved",
      "Book Manuel Antonio in advance; it's the most-visited park and has entry caps",
      "Download eBird app — Costa Rica has 900+ bird species, birding is world-class"
    ],
    specificBeaches: [
      { name: "Manuel Antonio Beach", description: "National park beach ringed by jungle — wildlife everywhere, incredible snorkeling", tip: "Book park entry online (max 800/day); bring your own snorkel" },
      { name: "Playa Conchal", description: "Unique beach made of millions of crushed seashells, turquoise water, snorkeling paradise", tip: "Near Tamarindo; some sections are resort-private — find the public access path" }
    ],
    specificClubs: [
      { name: "Tamarindo Diria Beach Bar", entryPrice: "No cover", vibe: "Beach bar directly on the sand, sunset specials, reggae nights", tip: "Friday night bonfire parties with live music — show up by 8pm" },
      { name: "Coco Loco (Manuel Antonio)", entryPrice: "No cover", vibe: "Outdoor beach club meets jungle bar, regular Latin nights", tip: "Saturdays have the best crowds — gets going around 10pm" },
      { name: "El Gato Negro (Nosara)", entryPrice: "No cover", vibe: "Surf bar in the jungle, communal tables, cocktails under the stars", tip: "Live music Wednesday and Saturday; great weekly pizza nights" }
    ],
    specificRestaurants: [
      { name: "Soda Sanchez (La Fortuna)", mustOrder: "Casado with fresh tilapia and patacones", avgCost: "$8–12 per person", vibe: "No-frills local soda (diner) — giant portions, incredible value" },
      { name: "Nogui's (Tamarindo)", mustOrder: "Gallo pinto breakfast and fresh OJ", avgCost: "$10–15 per person", vibe: "Legendary breakfast spot, open since 1978, huge portions" },
      { name: "Emilio's Café (Monteverde)", mustOrder: "Homemade empanadas and local coffee", avgCost: "$8–14 per person", vibe: "Tiny café with mountain views, artisan Costa Rican coffee" }
    ],
    specificActivities: [
      { name: "Arenal Hot Springs (Tabacón)", cost: "$60–90 per person", duration: "Half day/evening", tip: "Evening visits (after 6pm) are cheaper and more atmospheric" },
      { name: "Pacuare River Rafting", cost: "$85–120 per person", duration: "Full day", tip: "Class III–IV rapids; Ríos Tropicales is the most reputable operator" },
      { name: "Monteverde Zip-line (Sky Adventures)", cost: "$75–95 per person", duration: "3 hours", tip: "Book the 7-line combo; add hanging bridges for a great full morning" },
      { name: "Manuel Antonio Wildlife Tour", cost: "$45–65 per person", duration: "3 hours", tip: "Guided tours spot 3x more wildlife — sloths, monkeys, toucans guaranteed" }
    ],
    drinkPrices: { localBeer: "$2–4", cocktail: "$7–13", water: "$1–2" },
    foodPrices: { streetFood: "$3–7", midRestaurant: "$12–22", niceRestaurant: "$30–55" },
    seasonalPricing: {
      peak: { months: "Dec–Apr", note: "Dry season — best hiking and wildlife, highest prices", multiplier: 1.4 },
      shoulder: { months: "May–Jun, Nov", note: "Green season beginning — waterfalls full, fewer crowds", multiplier: 1.0 },
      off: { months: "Jul–Oct", note: "Rainiest months — rivers rage, waterfalls spectacular, cheapest", multiplier: 0.7 }
    }
  },
  {
    id: "medellin-colombia",
    name: "Medellín",
    country: "Colombia",
    airportCode: "MDE",
    flag: "🇨🇴",
    gradient: "linear-gradient(135deg, #e63946, #ffb703)",
    description: "Once called the world's most dangerous city, Medellín's stunning transformation into a vibrant, innovative metropolis is one of the great urban comeback stories. Set in a lush Andean valley with eternal spring weather, it's now Colombia's coolest city.",
    climate: "City of Eternal Spring (~72°F year-round)",
    language: "Spanish",
    currency: "Colombian Peso (COP) — $1 USD ≈ 3,900 COP",
    bestTime: "December – February, July – August",
    activities: ["nightlife", "culture", "food", "hiking"],
    vibe: "Eternal spring city",
    hotelRange: { budget: 20, mid: 70, luxury: 250 },
    dailyBudget: { budget: 35, mid: 80, luxury: 200 },
    thingsToDo: [
      "Ride the Metrocable to Comunas 13 and explore the street art",
      "Visit the open-air Botero Sculptures in Plaza Botero",
      "Day trip to Guatapé — colorful town with a massive rock to climb",
      "Take the Pueblito Paisa replica on Cerro Nutibara for city views",
      "Salsa dancing at La 70 nightlife strip",
      "Coffee tour to a local finca in the Coffee Region (1hr away)",
      "Explore the botanical garden and Parque Explora science museum",
      "Tejo night — Colombia's chaotic traditional game involving beer and gunpowder"
    ],
    foodMustTry: [
      "Bandeja paisa (epic platter of beans, rice, chicharrón, egg, arepas, chorizo)",
      "Arepas de chócolo (sweet corn flatbreads with cheese)",
      "Mondongo soup (tripe soup — very local, very delicious)",
      "Mazamorra con panela (corn porridge with sugarcane syrup)",
      "Colombian craft beer at Cervecería Libre or The Beer Factory"
    ],
    tips: [
      "Use the metro + Metrocable + escalators — Medellín's public transport is excellent and cheap",
      "Hire a local guide for Comuna 13 — adds context and supports the community",
      "Dollars go extremely far here — budget travelers can live like kings"
    ],
    specificBeaches: [],
    specificClubs: [
      { name: "Vintrash", entryPrice: "$5–10", vibe: "Beloved underground club in El Poblado, indie + electronic, young crowd", tip: "Opens 11pm, peaks at 2am — cheap drinks and no attitude" },
      { name: "Envy Rooftop (El Poblado)", entryPrice: "$10–20", vibe: "Rooftop club with panoramic valley views, reggaeton and Latin pop", tip: "Arrive before midnight to get a terrace spot" },
      { name: "La 70 Strip (Laureles)", entryPrice: "Varies by bar", vibe: "10+ bars in a row on Avenida 70 — the local Medellín nightlife strip", tip: "More authentic and cheaper than El Poblado; Uber back after midnight" }
    ],
    specificRestaurants: [
      { name: "El Cielo (El Poblado)", mustOrder: "8-course chef's tasting menu", avgCost: "$60–90 per person", vibe: "Michelin-recognized molecular gastronomy — spectacular and unique" },
      { name: "Mondongos (Multiple Locations)", mustOrder: "Bandeja paisa and mondongo soup", avgCost: "$8–14 per person", vibe: "Medellín institution for classic paisa food, massive portions" },
      { name: "Pergamino Café", mustOrder: "V60 pour-over with Colombian single origin", avgCost: "$4–8 per person", vibe: "World-class specialty coffee shop in El Poblado — a must for coffee lovers" }
    ],
    specificActivities: [
      { name: "Guatapé Day Trip (El Peñol Rock)", cost: "$15–20 round trip bus + $5 entry", duration: "Full day", tip: "650 steps to the top — go early before tour groups; picturesque town is gorgeous" },
      { name: "Comuna 13 Walking Tour", cost: "$20–35 per person (guided)", duration: "2–3 hours", tip: "Book a tour with a local from the neighborhood — money goes to the community" },
      { name: "Coffee Region Finca Tour (Salento)", cost: "$50–80 per person", duration: "Full day from Medellín", tip: "Stay overnight in Salento to explore the Cocora Valley at dawn" },
      { name: "Tejo (Traditional Colombian Sport)", cost: "$5–10 including beer", duration: "2 hours", tip: "Exploding gunpowder targets + beers = best $8 you'll spend. Zona Rosa area." }
    ],
    drinkPrices: { localBeer: "$1–2", cocktail: "$4–8", water: "$0.50–1" },
    foodPrices: { streetFood: "$2–4", midRestaurant: "$8–15", niceRestaurant: "$25–50" },
    seasonalPricing: {
      peak: { months: "Dec–Jan, Jul–Aug", note: "Feria de las Flores (Aug) is incredible but hotels double in price", multiplier: 1.4 },
      shoulder: { months: "Mar–Apr, Oct–Nov", note: "Best value and good weather in the eternal spring", multiplier: 1.0 },
      off: { months: "May–Jun, Sep", note: "Rainiest months — still very enjoyable, cheapest rates", multiplier: 0.75 }
    }
  },
  {
    id: "cartagena-colombia",
    name: "Cartagena",
    country: "Colombia",
    airportCode: "CTG",
    flag: "🇨🇴",
    gradient: "linear-gradient(135deg, #f4a261, #e76f51)",
    description: "One of the most beautiful colonial cities in the Americas — a UNESCO-listed walled old city of candy-colored buildings, bougainvillea-draped balconies, and a buzzing rooftop bar and beach-club scene on Bocagrande.",
    climate: "Hot & Tropical",
    language: "Spanish",
    currency: "Colombian Peso (COP) — $1 USD ≈ 3,900 COP",
    bestTime: "December – April",
    activities: ["culture", "nightlife", "beach", "food"],
    vibe: "Colonial Caribbean gem",
    hotelRange: { budget: 30, mid: 100, luxury: 400 },
    dailyBudget: { budget: 45, mid: 110, luxury: 280 },
    thingsToDo: [
      "Get lost inside the walled city (Ciudad Amurallada)",
      "Sunset cocktails from a rooftop bar in Getsemaní",
      "Island hop to Islas del Rosario — Colombia's best snorkeling",
      "Day trip to Playa Blanca on Isla Barú",
      "Tour Castillo San Felipe de Barajas fortress",
      "Take a chiva bus party through the streets at night",
      "Watch the sunset from the clock tower and city walls",
      "Explore the artsy, graffiti-covered Getsemaní neighborhood"
    ],
    foodMustTry: [
      "Arepa de huevo (deep-fried arepa stuffed with egg)",
      "Ceviche costeño (cooked shrimp in citrus and tomato)",
      "Cazuela de mariscos (creamy seafood stew)",
      "Patacones with hogao sauce and fresh cheese",
      "Fresh tropical jugos (lulo, maracuyá, corozo)"
    ],
    tips: [
      "Stay inside the walled city for the best experience — it's magical at night",
      "Negotiate with lanchas (boats) for Rosario Islands, or book a tour agency",
      "It's very hot and humid — a rooftop pool is worth paying extra for"
    ],
    specificBeaches: [
      { name: "Playa Blanca (Isla Barú)", description: "Stunning white-sand beach on a nearby island — one of Colombia's most beautiful", tip: "Day trip from Cartagena costs $30–50 via lancha; arrive by 9am before day-trippers" },
      { name: "Playa de Bocagrande", description: "City beach in the Bocagrande district — urban, lively, with beach vendors and bars", tip: "Free access; Caribbean water is calm here, good for swimming" }
    ],
    specificClubs: [
      { name: "Café Havana (Getsemaní)", entryPrice: "$5–10", vibe: "Legendary salsa club in a colonial building — the best in Cartagena", tip: "Live son cubano bands start at 9pm; lessons available before that" },
      { name: "Tu Candela", entryPrice: "$10–20", vibe: "Rooftop bar-club inside the walled city, great views and Latin beats", tip: "Best on Thursday through Saturday; terrace has panoramic views" },
      { name: "Chiva Bus Party", entryPrice: "$25–40", vibe: "Open-air bus party through the streets with rum punch, music, and dancing", tip: "Departs from the clock tower nightly around 9pm — book through your hotel" }
    ],
    specificRestaurants: [
      { name: "La Cevichería", mustOrder: "Ceviche de camarones with coconut leche de tigre", avgCost: "$15–25 per person", vibe: "Casual but renowned — made famous by Anthony Bourdain's visit" },
      { name: "El Boliche Cebichería", mustOrder: "Tiradito de atún", avgCost: "$12–20 per person", vibe: "Local favorite, fresh ceviche daily, in Getsemaní" },
      { name: "Marea by Rausch", mustOrder: "Whole Caribbean lobster", avgCost: "$50–80 per person", vibe: "Upscale waterfront, Bogotá chef, stunning presentation" }
    ],
    specificActivities: [
      { name: "Islas del Rosario Snorkeling Tour", cost: "$40–65 per person", duration: "Full day", tip: "Choose a tour that includes the aquarium stop and a beach lunch" },
      { name: "Castillo San Felipe Tour", cost: "$8 entry", duration: "1.5 hours", tip: "Self-guided is fine; the tunnels and ramparts are the highlights — bring a flashlight" },
      { name: "Sunset Cocktails Cruise (Cartagena Bay)", cost: "$30–50 per person", duration: "2 hours", tip: "Book with a small operator for a private catamaran — better than big group tours" },
      { name: "Cooking Class (Cartagena Culinary)", cost: "$45–65 per person", duration: "3 hours", tip: "Make arepas, sancocho, and ceviche — includes market visit and full meal" }
    ],
    drinkPrices: { localBeer: "$1–3", cocktail: "$5–10", water: "$0.50–1" },
    foodPrices: { streetFood: "$2–5", midRestaurant: "$10–20", niceRestaurant: "$30–60" },
    seasonalPricing: {
      peak: { months: "Dec–Jan", note: "Hottest party season, prices spike significantly", multiplier: 1.5 },
      shoulder: { months: "Feb–Apr, Nov", note: "Good weather, slightly lower prices", multiplier: 1.0 },
      off: { months: "May–Oct", note: "Rainy season — hot and humid, best deals available", multiplier: 0.7 }
    }
  },
  {
    id: "barcelona-spain",
    name: "Barcelona",
    country: "Spain",
    airportCode: "BCN",
    flag: "🇪🇸",
    gradient: "linear-gradient(135deg, #fcbf49, #e63946)",
    description: "Gaudí's surrealist architecture, endless tapas bars, late-night clubs that don't fill up until 2am, and beaches right in the city — Barcelona is one of the world's most seductive cities for young travelers.",
    climate: "Mediterranean",
    language: "Catalan & Spanish",
    currency: "Euro (EUR) — $1 USD ≈ 0.92 EUR",
    bestTime: "April – June, September – October",
    activities: ["culture", "nightlife", "beach", "food"],
    vibe: "Architecture & nightlife",
    hotelRange: { budget: 70, mid: 180, luxury: 550 },
    dailyBudget: { budget: 80, mid: 160, luxury: 380 },
    thingsToDo: [
      "Explore the Sagrada Família (book ahead — queues are massive)",
      "Walk La Rambla and get lost in the Gothic Quarter",
      "Visit Park Güell for mosaic terraces and city panoramas",
      "Spend a morning at Barceloneta Beach",
      "Bar crawl through El Raval and Born neighborhoods",
      "Dance until sunrise at Opium, Pacha, or Razzmatazz",
      "Catch an FC Barcelona match at Camp Nou stadium",
      "Day trip to Montserrat monastery in the mountains"
    ],
    foodMustTry: [
      "Pan con tomate (bread rubbed with tomato and olive oil — deceptively incredible)",
      "Patatas bravas with aioli",
      "Jamón Ibérico de bellota — the finest cured ham in the world",
      "Fresh seafood paella on the beachfront",
      "Cava (Spanish sparkling wine) at La Barceloneta market bars"
    ],
    tips: [
      "Pickpockets are rampant on La Rambla — use a money belt",
      "Dinner is at 9pm+ here — restaurants before 8pm are tourist traps",
      "Buy a T-10 metro card for 10 trips — massive savings vs single tickets"
    ],
    specificBeaches: [
      { name: "Barceloneta Beach", description: "The city beach — urban, lively, with beach volleyball and bars right on the sand", tip: "Crowded Jul–Aug; go at 9am or after 6pm for breathing room" },
      { name: "Sitges Beach (Day Trip)", description: "Charming town 35 min by train with quieter, more beautiful Mediterranean beaches", tip: "Trains run every 30 min from Passeig de Gràcia — €8 round trip" }
    ],
    specificClubs: [
      { name: "Razzmatazz", entryPrice: "€15–25", vibe: "5 rooms, 5 genres — the best club night in Barcelona for variety", tip: "Pop Hits room fills up fastest; techno in The Loft until 6am" },
      { name: "Opium Barcelona", entryPrice: "€20–30", vibe: "Beachfront club next to Barceloneta, international DJs, open-air terrace", tip: "Guest list (free) available online; arrive before 1am or queue for 30+ min" },
      { name: "Pacha Barcelona", entryPrice: "€20–35", vibe: "World-famous brand, high-energy house and techno, glamorous crowd", tip: "Buy tickets online — door prices are higher; opens at midnight" }
    ],
    specificRestaurants: [
      { name: "El Xampanyet (El Born)", mustOrder: "Jamón, anchovies, and house cava", avgCost: "$20–30 per person", vibe: "Traditional champanyeria open since 1929 — one of Barcelona's most beloved bars" },
      { name: "La Boqueria (Market Stalls)", mustOrder: "Fresh oysters, jamón, and fruit smoothies", avgCost: "$10–20 per person", vibe: "Iconic covered market — go to the back stalls where locals eat to avoid tourist markup" },
      { name: "Cervecería Catalana", mustOrder: "Patatas bravas and pan con tomate", avgCost: "$18–28 per person", vibe: "Classic Barcelona tapas bar, always packed, no reservations needed" }
    ],
    specificActivities: [
      { name: "Sagrada Família (Tower Access)", cost: "€26–36 per person", duration: "2 hours", tip: "Book online 3 weeks ahead — skip-the-line tickets often sell out" },
      { name: "Park Güell (Monumental Zone)", cost: "€10 per person", duration: "1.5 hours", tip: "Timed entry required online — 8am slot has best light and fewest people" },
      { name: "FC Barcelona Match (Camp Nou)", cost: "€50–200 per person", duration: "3 hours", tip: "Buy from the official FC Barcelona website only — many third-party sites are scams" },
      { name: "Gothic Quarter Walking Tour", cost: "$15–25 per person (guided)", duration: "2 hours", tip: "Free walking tour exists (tip-based) — 'Sandeman's Barcelona' is excellent" }
    ],
    drinkPrices: { localBeer: "$3–5", cocktail: "$10–16", water: "$2–3" },
    foodPrices: { streetFood: "$4–8", midRestaurant: "$18–30", niceRestaurant: "$45–80" },
    seasonalPricing: {
      peak: { months: "Jul–Aug", note: "Packed beach scene but exhausting heat and crowds — book 3+ months ahead", multiplier: 1.5 },
      shoulder: { months: "Apr–Jun, Sep–Oct", note: "Best time — warm, fewer crowds, lower prices", multiplier: 1.0 },
      off: { months: "Nov–Mar", note: "Cool and quiet — great for culture, poor for beach", multiplier: 0.7 }
    }
  },
  {
    id: "ibiza-spain",
    name: "Ibiza",
    country: "Spain",
    airportCode: "IBZ",
    flag: "🇪🇸",
    gradient: "linear-gradient(135deg, #7209b7, #f72585)",
    description: "The global capital of club culture — Ibiza's legendary superclubs (Amnesia, Pacha, Hi, DC-10) draw the world's top DJs all summer long. But there's also a serene side: stunning coves, charming Dalt Vila, and hippy markets.",
    climate: "Mediterranean",
    language: "Catalan, Spanish & English",
    currency: "Euro (EUR) — $1 USD ≈ 0.92 EUR",
    bestTime: "June – September",
    activities: ["nightlife", "beach", "culture"],
    vibe: "Club capital of the world",
    hotelRange: { budget: 60, mid: 200, luxury: 800 },
    dailyBudget: { budget: 100, mid: 250, luxury: 600 },
    thingsToDo: [
      "Dance all night at Pacha, Amnesia, Hï Ibiza, or DC-10",
      "Watch the legendary sunset at Café del Mar in San Antonio",
      "Cliff-jump at Es Vedrà or Cala d'Hort secret coves",
      "Day trip by boat to Formentera — arguably Spain's most beautiful island",
      "Explore Dalt Vila — Ibiza's UNESCO-listed old town",
      "Shop the Las Dalias hippie market on Saturdays",
      "Beach club day at Nikki Beach or Destino Pacha",
      "Rent a scooter and find secret coves off the beaten path"
    ],
    foodMustTry: [
      "Bullit de peix (traditional fish stew served with rice)",
      "Flaó (Ibizian cheesecake with mint and anise)",
      "Grilled fresh fish at a finca restaurant inland",
      "Hierbas Ibicencas (the local herb liqueur — 30+ botanicals)",
      "Paella at a beachfront chiringuito"
    ],
    tips: [
      "Club entry + drinks can easily be $150–300 per night — budget accordingly",
      "The best parties are June–September; Ibiza in winter is nearly a ghost town",
      "Pre-book clubs online for discounted entry, especially for the famous closing parties in October"
    ],
    specificBeaches: [
      { name: "Cala Conta (Platges de Comte)", description: "Multiple crystal-clear coves with Caribbean-like turquoise water — Ibiza's best beach", tip: "Parking fills by 10am in summer — take a bus from San Antonio (€3)" },
      { name: "Cala Salada", description: "Small, scenic cove surrounded by pine trees, great snorkeling, very local", tip: "No facilities — bring everything you need; 10 min from San Antonio by scooter" }
    ],
    specificClubs: [
      { name: "Pacha Ibiza", entryPrice: "€40–80", vibe: "The original superclub — multiple rooms, cherry logo, elegant and hedonistic", tip: "Friday nights are best; book VIP table packages for groups for fixed costs" },
      { name: "Amnesia", entryPrice: "€30–60", vibe: "Open-air terrace and indoor main room — legendary foam parties and big DJs", tip: "Foam party (Tuesdays) is a bucket-list experience — wear old clothes" },
      { name: "DC-10", entryPrice: "€20–40", vibe: "Underground techno club, aircraft parked outside, unfiltered and sweaty", tip: "Monday Circoloco is the most famous weekly club night in the world" }
    ],
    specificRestaurants: [
      { name: "Sa Caleta Restaurant", mustOrder: "Bullit de peix (Ibizan fish stew)", avgCost: "$35–55 per person", vibe: "Wooden fishing shacks directly on the rocks at the sea — magical setting" },
      { name: "Can Pilot (Santa Gertrudis)", mustOrder: "Grilled sobrasada and local cheese platter", avgCost: "$20–35 per person", vibe: "Inland village bar — no tourism, all locals, incredible value" },
      { name: "La Paloma (San Lorenzo)", mustOrder: "Organic pasta and wood-fired vegetables", avgCost: "$30–50 per person", vibe: "Garden restaurant in a farmhouse — beloved by the creative Ibiza crowd" }
    ],
    specificActivities: [
      { name: "Formentera Day Trip by Ferry", cost: "€25–35 round trip ferry", duration: "Full day", tip: "Rent a scooter there (€25/day) to explore the entire island in one day" },
      { name: "Sunset at Café del Mar (San Antonio)", cost: "Free (buy a drink)", duration: "1.5 hours", tip: "Arrive 45 min before sunset to get a spot; it becomes a free outdoor bar after sunset" },
      { name: "Las Dalias Hippie Market (Saturday)", cost: "Free entry", duration: "2–3 hours", tip: "Artisan jewelry, bohemian fashion, world food — go in the evening for nighttime market vibes" },
      { name: "Boat Charter to Secret Coves", cost: "€60–120 per person (shared charter)", duration: "Full day", tip: "Split a 6-person boat — far better than crowded tour boats" }
    ],
    drinkPrices: { localBeer: "$5–8", cocktail: "$15–25", water: "$3–5" },
    foodPrices: { streetFood: "$5–10", midRestaurant: "$25–45", niceRestaurant: "$60–120" },
    seasonalPricing: {
      peak: { months: "Jul–Aug", note: "Club season peak — most expensive weeks of the year, book months ahead", multiplier: 2.0 },
      shoulder: { months: "Jun, Sep", note: "Great weather, slightly lower prices, all clubs still open", multiplier: 1.2 },
      off: { months: "Oct–May", note: "Island mostly closed — ghost town, only a few bars open year-round", multiplier: 0.5 }
    }
  },
  {
    id: "lisbon-portugal",
    name: "Lisbon",
    country: "Portugal",
    airportCode: "LIS",
    flag: "🇵🇹",
    gradient: "linear-gradient(135deg, #e9c46a, #e76f51)",
    description: "Europe's sunniest capital is having a major moment — cobblestone hills with epic viewpoints, soulful fado music echoing through the Alfama district, insanely cheap wine and petiscos, and a growing arts and nightlife scene.",
    climate: "Mediterranean",
    language: "Portuguese",
    currency: "Euro (EUR) — $1 USD ≈ 0.92 EUR",
    bestTime: "March – May, September – October",
    activities: ["culture", "nightlife", "food", "beach"],
    vibe: "Europe's cool underdog",
    hotelRange: { budget: 50, mid: 130, luxury: 420 },
    dailyBudget: { budget: 65, mid: 130, luxury: 320 },
    thingsToDo: [
      "Ride Tram 28 through Alfama's narrow streets (go early to avoid crowds)",
      "Watch fado live at a Tasca in Alfama or Mouraria",
      "Take the train to Sintra — fairy-tale palaces in the misty hills",
      "Sunset drinks at Miradouro da Graça viewpoint",
      "Day trip to the beach town of Cascais and Estoril",
      "Explore the Time Out Market Lisboa food hall",
      "Street art tour through Mouraria and Intendente neighborhoods",
      "Club night in the Cais do Sodré Pink Street area"
    ],
    foodMustTry: [
      "Pastel de nata (custard tarts) — especially at Pastéis de Belém with cinnamon",
      "Bifanas (juicy pork sandwiches from street stalls)",
      "Bacalhau à Brás (shredded codfish scrambled with eggs and potatoes)",
      "Polvo à lagareiro (wood-roasted octopus in olive oil)",
      "Ginjinha (sour cherry liqueur served in a chocolate cup)"
    ],
    tips: [
      "Lisbon hills are brutal — wear comfortable shoes and use the historic elevators and trams",
      "Portuguese wine and beer cost €1–3 at local cafes — cheaper than water in some places",
      "Uber is reliable and cheap; taxis are more expensive and can overcharge tourists"
    ],
    specificBeaches: [
      { name: "Praia de Cascais", description: "Beautiful beach 30 min by train from Lisbon in the charming coastal town of Cascais", tip: "€3 train from Cais do Sodré; Cascais town is lovely for dinner after the beach" },
      { name: "Praia da Comporta", description: "Wild, unspoiled Atlantic beach with dune systems and almost no development — stunning", tip: "1 hour south of Lisbon by car; no public transport — rent a car or join a tour" }
    ],
    specificClubs: [
      { name: "Lux Fragil", entryPrice: "€10–20", vibe: "Lisbon's best club — converted river warehouse, terrace with Tagus views, eclectic music", tip: "Co-owned by John Malkovich; opens at midnight, peaks at 3am — famous for long queues" },
      { name: "Titanic Sur Mer (Pink Street)", entryPrice: "€5–10", vibe: "Underground bar-club on Cais do Sodré's Pink Street, great vibe and cheap drinks", tip: "Pink Street is walkable — bar-hop the whole strip before choosing your final stop" },
      { name: "musicBox", entryPrice: "€5–15", vibe: "Live music venue and club, eclectic programming from jazz to electronic", tip: "Check their calendar — some nights have amazing live shows for under €10" }
    ],
    specificRestaurants: [
      { name: "Pastéis de Belém", mustOrder: "Pastel de nata with cinnamon and powdered sugar", avgCost: "$5–10 per person", vibe: "Original custard tart bakery since 1837 — always a queue but moves fast" },
      { name: "Taberna da Rua das Flores", mustOrder: "Octopus carpaccio and bacalhau à brás", avgCost: "$25–40 per person", vibe: "Modern tasca with excellent petiscos — beloved by locals, reserve ahead" },
      { name: "A Cevicheria", mustOrder: "Ceviche do momento (daily ceviche)", avgCost: "$20–35 per person", vibe: "Chef Kiko's iconic spot — Portuguese-Peruvian fusion, great cocktails, always packed" }
    ],
    specificActivities: [
      { name: "Sintra Palace Day Trip", cost: "€14 train + €15–25 palace entry", duration: "Full day", tip: "Pena Palace and Quinta da Regaleira are the must-sees; buy combined tickets online" },
      { name: "Fado Show at Mesa de Frades", cost: "€20–30 (includes drinks)", duration: "2 hours", tip: "Intimate tiled chapel turned fado restaurant — book well in advance" },
      { name: "Tuk-Tuk Miradouros Tour", cost: "€20–35 per person", duration: "1.5 hours", tip: "Hit all 7 viewpoints without hiking the brutal hills — worth every cent" },
      { name: "Time Out Market Food Hall", cost: "$15–25 per person", duration: "1.5 hours", tip: "Try 4–5 different dishes by top Lisbon chefs; go at lunch to avoid peak dinner queues" }
    ],
    drinkPrices: { localBeer: "$2–4", cocktail: "$8–14", water: "$1–2" },
    foodPrices: { streetFood: "$3–6", midRestaurant: "$15–25", niceRestaurant: "$35–60" },
    seasonalPricing: {
      peak: { months: "Jun–Aug", note: "Hot, very crowded, highest prices — book everything well ahead", multiplier: 1.5 },
      shoulder: { months: "Mar–May, Sep–Oct", note: "Ideal — warm, manageable crowds, shoulder pricing", multiplier: 1.0 },
      off: { months: "Nov–Feb", note: "Mild and quiet — great for culture, some rain", multiplier: 0.7 }
    }
  },
  {
    id: "amsterdam-netherlands",
    name: "Amsterdam",
    country: "Netherlands",
    airportCode: "AMS",
    flag: "🇳🇱",
    gradient: "linear-gradient(135deg, #e63946, #f4a261)",
    description: "A city of canals, bikes, world-class museums, and an unmatched liberal culture — Amsterdam is endlessly charming. The Golden Age canal houses, the Rijksmuseum, and the buzzing Jordaan neighborhood all demand your time.",
    climate: "Oceanic (mild, can be rainy)",
    language: "Dutch (English spoken everywhere)",
    currency: "Euro (EUR) — $1 USD ≈ 0.92 EUR",
    bestTime: "April – May (tulip season), June – August",
    activities: ["culture", "nightlife", "food"],
    vibe: "Canals & culture",
    hotelRange: { budget: 80, mid: 200, luxury: 550 },
    dailyBudget: { budget: 90, mid: 180, luxury: 400 },
    thingsToDo: [
      "Cruise the UNESCO-listed canal ring by rented boat or tour",
      "Visit the Anne Frank House (book months in advance)",
      "Rijksmuseum — Rembrandt, Vermeer, and Dutch Golden Age masterpieces",
      "Day trip to Keukenhof Gardens in tulip season (March–May)",
      "Rent bikes and cycle through Vondelpark and the Jordaan",
      "Bar hop through Leidseplein and Rembrandtplein squares",
      "Van Gogh Museum for the world's largest collection",
      "Heineken Experience brewery tour"
    ],
    foodMustTry: [
      "Stroopwafels fresh from the market (warm off the waffle iron)",
      "Haring (raw herring) with onion and pickles from a street cart",
      "Poffertjes (mini fluffy pancakes with powdered sugar)",
      "Bitterballen (crispy fried beef ragout balls) with mustard",
      "Dutch cheese board from Albert Cuyp Market"
    ],
    tips: [
      "Book the Anne Frank House and Rijksmuseum online weeks ahead — sold out fast",
      "Watch for cyclists — they have absolute right of way and will not stop for you",
      "The iAmsterdam card covers most museums and public transport for 24–72 hours"
    ],
    specificBeaches: [],
    specificClubs: [
      { name: "Paradiso", entryPrice: "€10–30 (concert/club)", vibe: "Converted 19th-century church — both live concerts and club nights, legendary venue", tip: "Check the calendar; some nights are 18+ only; sign up as a member for €5 discount" },
      { name: "Melkweg", entryPrice: "€10–25", vibe: "Multi-venue complex with clubs, cinema, and live music all under one roof", tip: "The Galaxy room has the best electronic nights; check schedule on their website" },
      { name: "Shelter Amsterdam (Noord)", entryPrice: "€10–20", vibe: "Underground techno bunker under the A'DAM Tower in Amsterdam Noord", tip: "Take the free ferry across the IJ river from Centraal Station — runs 24 hours" }
    ],
    specificRestaurants: [
      { name: "Broodje Bert (Herring Stalls)", mustOrder: "Hollandse nieuwe haring (raw herring) with pickles", avgCost: "$5–8 per person", vibe: "Street food carts scattered around the city — a true Dutch institution" },
      { name: "Winkel 43 (Jordaan)", mustOrder: "Apple pie (the best in Amsterdam, locals insist)", avgCost: "$8–14 per person", vibe: "Corner café on the Noordermarkt square — always a queue on market days" },
      { name: "Scheepskameel", mustOrder: "Grilled herring with rye bread and Dutch cheese", avgCost: "$20–32 per person", vibe: "Converted ship in the harbor, great views, Dutch-Nordic menu" }
    ],
    specificActivities: [
      { name: "Rijksmuseum (Night Watch)", cost: "€22.50 per person", duration: "2–3 hours", tip: "Book online — sells out weeks ahead; audio guide is worth the extra €5" },
      { name: "Keukenhof Tulip Gardens (Mar–May)", cost: "€22 per person", duration: "3–4 hours", tip: "Buy tickets online — day-of tickets often unavailable; go on a weekday" },
      { name: "Canal Boat Rental (Self-Drive)", cost: "€50–100/hr for the boat", duration: "2 hours", tip: "Mokumboot offers open electric boats; split between 4–8 people for great value" },
      { name: "Anne Frank House", cost: "€16 per person", duration: "1.5 hours", tip: "Must book online months in advance — genuinely sells out; emotional and essential" }
    ],
    drinkPrices: { localBeer: "$4–7", cocktail: "$11–18", water: "$2–4" },
    foodPrices: { streetFood: "$4–8", midRestaurant: "$18–30", niceRestaurant: "$45–75" },
    seasonalPricing: {
      peak: { months: "Apr–May (tulips), Jul–Aug", note: "Keukenhof and summer peak — very expensive and crowded", multiplier: 1.5 },
      shoulder: { months: "Mar, Jun, Sep–Oct", note: "Best overall — comfortable weather and reasonable prices", multiplier: 1.0 },
      off: { months: "Nov–Feb", note: "Cold and rainy but very affordable; Christmas markets are lovely", multiplier: 0.7 }
    }
  },
  {
    id: "prague-czech-republic",
    name: "Prague",
    country: "Czech Republic",
    airportCode: "PRG",
    flag: "🇨🇿",
    gradient: "linear-gradient(135deg, #023e8a, #48cae4)",
    description: "Storybook Central European city with the world's most affordable excellent beer, medieval cobblestone streets that feel like a film set, and a staggering Gothic-Baroque-Art Nouveau skyline that survived WWII intact.",
    climate: "Continental (cold winters, warm summers)",
    language: "Czech",
    currency: "Czech Koruna (CZK) — $1 USD ≈ 23 CZK",
    bestTime: "May – September",
    activities: ["culture", "nightlife", "food"],
    vibe: "Medieval fairytale",
    hotelRange: { budget: 25, mid: 80, luxury: 280 },
    dailyBudget: { budget: 40, mid: 90, luxury: 220 },
    thingsToDo: [
      "Walk across Charles Bridge at sunrise before the crowds",
      "Explore Prague Castle — the largest ancient castle complex in the world",
      "Wander the Old Town Square and watch the Astronomical Clock",
      "Drink Czech pilsner at a local hospoda (pub) — Pilsner Urquell homeland",
      "Day trip to Český Krumlov — smaller medieval town with a castle",
      "Club night in the Žižkov or Vinohrady neighborhoods (locals' favorite)",
      "Jewish Quarter (Josefov) — six synagogues and the sobering Old Jewish Cemetery",
      "Kayak or paddleboat on the Vltava River under Charles Bridge"
    ],
    foodMustTry: [
      "Svíčková (beef sirloin in cream sauce with bread dumplings and cranberry)",
      "Trdelník (chimney cake with cinnamon sugar — get it plain, not the gimmicky ice cream version)",
      "Guláš (beef goulash) with bread dumplings and a half-liter of pivo",
      "Nakládaný hermelín (marinated camembert in spiced oil)",
      "Fried cheese (smažený sýr) — a Czech pub staple"
    ],
    tips: [
      "Prague is ridiculously affordable — $5 gets you a half-liter of excellent beer in Old Town",
      "Avoid changing money at airport or tourist kiosks — terrible rates; use an ATM",
      "Old Town tourist restaurants are overpriced; walk two streets over for local prices"
    ],
    specificBeaches: [],
    specificClubs: [
      { name: "Cross Club (Praha 7)", entryPrice: "Free–€5", vibe: "Industrial steampunk club on multiple levels, underground techno, art installation paradise", tip: "Free before midnight most nights; the architecture alone is worth the visit" },
      { name: "Hemingway Bar (Old Town)", entryPrice: "No cover, €12–18 cocktails", vibe: "World-class Art Deco cocktail bar, precise pre-prohibition drinks, elegant and intimate", tip: "Reserve a spot — it's tiny and fills up every night. One of Europe's best bars." },
      { name: "SaSaZu (Holešovice)", entryPrice: "€10–20", vibe: "Prague's biggest club, Asian-inspired décor, international DJs, 2,000-capacity", tip: "Saturdays are biggest; get there before midnight for free or reduced entry" }
    ],
    specificRestaurants: [
      { name: "Lokál (Dlouhá)", mustOrder: "Svíčková with Pilsner Urquell unfiltered", avgCost: "$12–20 per person", vibe: "Old-school Czech dining hall — fresh tank beer and classic food, always packed" },
      { name: "Café Savoy", mustOrder: "Wiener Schnitzel with potato salad", avgCost: "$18–28 per person", vibe: "Belle Époque café with 8m coffered ceilings — Prague's most beautiful breakfast spot" },
      { name: "Maso a Kobliha (Nové Město)", mustOrder: "Smoked meat sandwich and craft Czech beer", avgCost: "$8–14 per person", vibe: "Local deli-bar hybrid, excellent food at unbelievable prices" }
    ],
    specificActivities: [
      { name: "Prague Castle + St. Vitus Cathedral", cost: "€15–25 combined ticket", duration: "3 hours", tip: "Go at 9am — tours crowd it by 11am; the cathedral interior is free if you just peek inside" },
      { name: "Charles Bridge at Sunrise", cost: "Free", duration: "1 hour", tip: "5:30–6:30am in summer has zero crowds — a truly magical experience" },
      { name: "Český Krumlov Day Trip", cost: "€10 round-trip bus + €10 castle entry", duration: "Full day", tip: "Student Agency bus is the best option; buy tickets online 24 hrs ahead" },
      { name: "Czech Beer Tasting Tour", cost: "$35–55 per person", duration: "3 hours", tip: "Many operators do walking tours through 4–5 local pubs with tasters and history" }
    ],
    drinkPrices: { localBeer: "$2–4", cocktail: "$8–14", water: "$1–2" },
    foodPrices: { streetFood: "$3–6", midRestaurant: "$10–18", niceRestaurant: "$28–50" },
    seasonalPricing: {
      peak: { months: "Jun–Aug", note: "Tourist peak — crowds on Charles Bridge are genuinely suffocating", multiplier: 1.4 },
      shoulder: { months: "Apr–May, Sep–Oct", note: "Best time — lovely weather, manageable crowds", multiplier: 1.0 },
      off: { months: "Nov–Mar", note: "Cold but magical Christmas markets (Dec) and dirt-cheap rooms", multiplier: 0.65 }
    }
  },
  {
    id: "greece-athens-santorini",
    name: "Greece — Athens & Santorini",
    country: "Greece",
    airportCode: "ATH",
    flag: "🇬🇷",
    gradient: "linear-gradient(135deg, #48cae4, #023e8a)",
    description: "From the ancient cradle of democracy to the most photographed sunsets on Earth — Greece delivers mythology, Mediterranean cuisine, whitewashed clifftop villages, and crystal-clear Aegean waters in one epic trip.",
    climate: "Mediterranean (hot, dry summers)",
    language: "Greek (English widely spoken in tourist areas)",
    currency: "Euro (EUR) — $1 USD ≈ 0.92 EUR",
    bestTime: "May – June, September – October",
    activities: ["culture", "beach", "food", "nightlife"],
    vibe: "Gods & gorgeous views",
    hotelRange: { budget: 50, mid: 160, luxury: 700 },
    dailyBudget: { budget: 70, mid: 160, luxury: 420 },
    thingsToDo: [
      "Watch the sun set over the caldera from Oia, Santorini",
      "Explore the Acropolis and Parthenon at sunrise in Athens",
      "Sail around Santorini's caldera to the volcanic hot springs",
      "Wander the windmills and cubist villages of Mykonos (ferry from Athens)",
      "Hike from Fira to Oia (9km, stunning caldera views the whole way)",
      "Athens: explore the Plaka neighborhood and National Archaeological Museum",
      "Red Beach and Black Beach on Santorini — unique volcanic landscapes",
      "Ferry hop to Naxos, Paros, or Milos for less-crowded alternatives"
    ],
    foodMustTry: [
      "Moussaka (layered eggplant, meat, and béchamel sauce)",
      "Souvlaki and gyros from an Athens street kiosk",
      "Fresh octopus grilled and served with ouzo",
      "Fava (split pea purée from Santorini — a local specialty)",
      "Loukoumades (Greek honey donuts with sesame and cinnamon)"
    ],
    tips: [
      "Santorini's iconic views come at a premium — Oia hotels are 2–3x the price of Fira",
      "Ferries between Athens and Santorini take 5–8 hrs; flying takes 55 minutes",
      "Visit in May or September — July/August is crushingly hot and crowded"
    ],
    specificBeaches: [
      { name: "Red Beach (Santorini)", description: "Dramatic volcanic red-and-black cliffs frame a crimson pebble beach — utterly unique", tip: "Short hike from the parking area; waves can be rough — watch swimming conditions" },
      { name: "Platis Gialos (Mykonos)", description: "Long sandy beach 4km from Mykonos Town, multiple beach clubs, great swimming", tip: "Water bus from the Old Port (€2) — avoid taking a taxi, they overcharge" }
    ],
    specificClubs: [
      { name: "Cavo Paradiso (Mykonos)", entryPrice: "€30–60", vibe: "Legendary outdoor superclub on a clifftop over the Aegean — world's most dramatic club setting", tip: "Open June–September only; international headline DJs every weekend" },
      { name: "180° Sunset Bar (Oia, Santorini)", entryPrice: "No cover, €14–20 cocktails", vibe: "Arguably the world's best sunset view bar — caldera panorama with craft cocktails", tip: "Reserve a table for sunset 2 weeks ahead — walk-ins are turned away in peak season" },
      { name: "Athenaeum InterContinental Bar (Athens)", entryPrice: "No cover", vibe: "Rooftop bar with Acropolis view, Athenian crowd, sophisticated cocktails", tip: "Friday night is buzzing; best views from 9–11pm when the Acropolis is still lit" }
    ],
    specificRestaurants: [
      { name: "Diporto Agoras (Athens Central Market)", mustOrder: "Chickpea soup and fried cod with skordalia", avgCost: "$10–16 per person", vibe: "Legendary underground taverna, open lunch only — no menu, no sign, just incredible food" },
      { name: "Selene (Fira, Santorini)", mustOrder: "Fava santorinis and local Vinsanto wine pairing", avgCost: "$50–80 per person", vibe: "Fine dining in a cliff-carved room — the best modern Greek cuisine on the island" },
      { name: "Thanasis (Athens, Monastiraki)", mustOrder: "Mixed kebab platter with tzatziki and pita", avgCost: "$10–18 per person", vibe: "Athens institution since 1960s — best souvlaki in the city, open until 2am" }
    ],
    specificActivities: [
      { name: "Acropolis + Parthenon (Athens)", cost: "€20 per person (combined sites)", duration: "2–3 hours", tip: "Go at 8am the moment it opens — fully lit and nearly empty for first 90 minutes" },
      { name: "Santorini Caldera Sailing Tour", cost: "€50–80 per person (shared yacht)", duration: "5 hours", tip: "Includes volcano walk, hot springs swim, and Oia dinner stop — book Sailing Santorini" },
      { name: "Fira to Oia Hike", cost: "Free", duration: "3–4 hours", tip: "Start at 7am to beat the heat and arrive in Oia for lunch before the sunset crowds" },
      { name: "Ferry to Milos (Secret Greece)", cost: "€35–55 round trip", duration: "2 days suggested", tip: "Sarakiniko Beach's lunar white rock formations are unlike anything in the Greek islands" }
    ],
    drinkPrices: { localBeer: "$4–6", cocktail: "$12–20", water: "$1–3" },
    foodPrices: { streetFood: "$3–7", midRestaurant: "$18–30", niceRestaurant: "$50–100" },
    seasonalPricing: {
      peak: { months: "Jul–Aug", note: "Santorini is at absolute maximum capacity — book 6+ months ahead for good hotels", multiplier: 2.0 },
      shoulder: { months: "May–Jun, Sep–Oct", note: "Best time — warm, fewer crowds, 25–40% cheaper than peak", multiplier: 1.0 },
      off: { months: "Nov–Apr", note: "Many hotels close in Santorini; Athens is open and quiet with great prices", multiplier: 0.6 }
    }
  },
  {
    id: "bali-indonesia",
    name: "Bali",
    country: "Indonesia",
    airportCode: "DPS",
    flag: "🇮🇩",
    gradient: "linear-gradient(135deg, #2d6a4f, #95d5b2)",
    description: "The Island of the Gods — terraced rice paddies glowing emerald green, ancient Hindu temples wreathed in incense smoke, world-class surf breaks, and a wellness-meets-party culture unlike anywhere else on Earth.",
    climate: "Tropical (dry season Apr–Oct)",
    language: "Balinese & Indonesian (English in tourist areas)",
    currency: "Indonesian Rupiah (IDR) — $1 USD ≈ 16,000 IDR",
    bestTime: "April – October (dry season)",
    activities: ["beach", "culture", "hiking", "food", "water"],
    vibe: "Spiritual surf paradise",
    hotelRange: { budget: 15, mid: 80, luxury: 400 },
    dailyBudget: { budget: 30, mid: 80, luxury: 250 },
    thingsToDo: [
      "Watch the sunrise from the rim of Mount Batur volcano",
      "Surf Kuta, Canggu, Uluwatu, or Padang Padang beaches",
      "Attend a Kecak fire dance performance at Uluwatu Temple at sunset",
      "Swing over the jungle in Ubud (the famous Instagram swing)",
      "Rice terrace trek through Tegallalang or Jatiluwih",
      "Spiritual cleansing ceremony at Tirta Empul holy water temple",
      "Explore the monkey forest and temples of Ubud",
      "Day trip to Nusa Penida for Kelingking Beach cliff views"
    ],
    foodMustTry: [
      "Babi guling (Balinese suckling pig roast — Ubud's specialty)",
      "Nasi goreng (Indonesian fried rice with egg, satay, and crackers)",
      "Bebek betutu (slow-cooked duck in a banana leaf with 30 spices)",
      "Jimbaran-style grilled seafood on the beach at sunset",
      "Fresh tropical fruit plates — mangosteen, snake fruit, and rambutan"
    ],
    tips: [
      "Rent a scooter for under $5/day to explore independently — most locals do",
      "Dress respectfully at temples — always bring a sarong (provided at major temples)",
      "Ubud is for culture and nature; Seminyak/Canggu is trendy cafes; Kuta/Legian is budget party"
    ],
    specificBeaches: [
      { name: "Kelingking Beach (Nusa Penida)", description: "T-Rex shaped cliff formation over a turquoise bay — the most dramatic view in Bali", tip: "45-min speedboat to Nusa Penida; the beach itself is a very steep 45-min hike down" },
      { name: "Bingin Beach (Uluwatu)", description: "Cliff-backed surf beach with cheap warung bars on the sand — very local feel", tip: "Short steep staircase down the cliff; best at mid-tide for swimming" }
    ],
    specificClubs: [
      { name: "Finns Beach Club (Canggu)", entryPrice: "$15–20 min spend", vibe: "Enormous pool club on the beach, 10+ bars, DJ all day and night", tip: "Buy tickets online to skip the queue; day passes include sun lounger" },
      { name: "Potato Head Beach Club (Seminyak)", entryPrice: "$12 min spend", vibe: "Iconic architectural beach club, semicircular facade, sunset DJs", tip: "Arrive at 4pm for sunset — the back-lit pool at dusk is Instagram gold" },
      { name: "Motel Mexicola (Seminyak)", entryPrice: "No cover", vibe: "Mexican cantina vibes, neon and noise, excellent margaritas, packed every night", tip: "Great for dinner that turns into a party — arrive at 7pm for the best atmosphere" }
    ],
    specificRestaurants: [
      { name: "Ibu Oka (Ubud)", mustOrder: "Babi guling (suckling pig) combo plate", avgCost: "$5–10 per person", vibe: "Anthony Bourdain-famous suckling pig hole-in-the-wall — legendary and cheap" },
      { name: "Locavore (Ubud)", mustOrder: "7-course tasting menu of Indonesian seasonal ingredients", avgCost: "$70–100 per person", vibe: "One of Asia's 50 Best restaurants — book 4 weeks ahead" },
      { name: "Warung Babi Guling Pak Malen (Seminyak)", mustOrder: "Babi guling with rice and crackers", avgCost: "$4–7 per person", vibe: "Best suckling pig in Seminyak, tiny roadside warung, sells out by noon" }
    ],
    specificActivities: [
      { name: "Mount Batur Sunrise Trek", cost: "$35–55 per person (guided)", duration: "5 hours (2am start)", tip: "Bring warm layers — summit is 1,717m and cold before sunrise; views are otherworldly" },
      { name: "Uluwatu Kecak Fire Dance", cost: "$15 entry", duration: "1.5 hours", tip: "Show starts at 6pm at cliff edge; arrive 30 min early for a front-row cliff seat" },
      { name: "Nusa Penida Day Trip", cost: "$25 speedboat + $40–60 tour", duration: "Full day", tip: "Book with a local guide who covers Kelingking, Angel's Billabong, and Crystal Bay" },
      { name: "Tegallalang Rice Terrace Walk", cost: "$3 entry donation", duration: "1.5 hours", tip: "Go at 7–8am — empty and misty before tour buses arrive at 9:30am" }
    ],
    drinkPrices: { localBeer: "$2–4", cocktail: "$6–12", water: "$0.50–1" },
    foodPrices: { streetFood: "$1–4", midRestaurant: "$8–18", niceRestaurant: "$30–70" },
    seasonalPricing: {
      peak: { months: "Jul–Aug, Dec", note: "Dry season peak — crowds and higher prices, book villas early", multiplier: 1.4 },
      shoulder: { months: "Apr–Jun, Sep–Oct", note: "Best time — dry, fewer Australians, slightly lower prices", multiplier: 1.0 },
      off: { months: "Nov–Mar", note: "Wet season — heavy daily showers, cheapest prices, still surfable", multiplier: 0.7 }
    }
  },
  {
    id: "bangkok-thailand",
    name: "Bangkok",
    country: "Thailand",
    airportCode: "BKK",
    flag: "🇹🇭",
    gradient: "linear-gradient(135deg, #ffb703, #fb8500)",
    description: "A glorious sensory overload — ornate Buddhist temples shimmer next to rooftop cocktail bars, street food sizzles on every corner, and night markets and Muay Thai fights keep the city buzzing 24/7. A first-timer's absolute must.",
    climate: "Tropical (hot & humid; rainy season May–Oct)",
    language: "Thai (English in tourist areas)",
    currency: "Thai Baht (THB) — $1 USD ≈ 35 THB",
    bestTime: "November – February (cool season)",
    activities: ["culture", "food", "nightlife"],
    vibe: "Chaos & temples",
    hotelRange: { budget: 15, mid: 70, luxury: 300 },
    dailyBudget: { budget: 30, mid: 80, luxury: 200 },
    thingsToDo: [
      "Explore the Grand Palace and Wat Phra Kaew (Emerald Buddha)",
      "Float the klongs (canals) by longtail boat",
      "Shop and eat through Chatuchak Weekend Market (15,000 stalls)",
      "Watch a professional Muay Thai fight at Rajadamnern Stadium",
      "Rooftop bar crawl — Vertigo, Sky Bar, Octave",
      "Thai massage at a traditional massage school (WAT PHO trained)",
      "Night market hop at Rot Fai and Jodd Fairs",
      "Day trip to Ayutthaya — ancient temple ruins by train"
    ],
    foodMustTry: [
      "Pad Thai from a wok on the street at 2am",
      "Tom yum goong (spicy-sour prawn soup)",
      "Som tam (green papaya salad with dried shrimp and peanuts)",
      "Mango sticky rice with fresh coconut cream",
      "Guay tiew (boat noodles — rich blood-based broth) at Or Tor Kor market"
    ],
    tips: [
      "Take the BTS Skytrain and MRT everywhere — traffic jams are legendary",
      "Dress modestly at temples — shoulders and knees must be covered",
      "Never disrespect the King or royal family — it's a criminal offense"
    ],
    specificBeaches: [],
    specificClubs: [
      { name: "Levels Club & Lounge (Nana)", entryPrice: "Free–$10", vibe: "Multi-floor club with multiple music genres, popular with expats and tourists", tip: "Located in Sukhumvit Soi 11 entertainment area — easy to hop between bars nearby" },
      { name: "Sky Bar at Lebua (State Tower)", entryPrice: "No cover, $15–20 cocktails", vibe: "Hangover's 'Sirocco' rooftop bar with 360° Bangkok skyline views — spectacular", tip: "Dress code enforced (smart casual); go at 7pm for sunset before it gets crowded" },
      { name: "Jodd Fairs Night Market", entryPrice: "Free", vibe: "Huge night market/street food district with live music — not a club but a vibe", tip: "Open Thu–Sun 5pm–midnight; try the boat noodles and mango sticky rice stalls" }
    ],
    specificRestaurants: [
      { name: "Jay Fai (Michelin-Starred Street Food)", mustOrder: "Crab omelette and drunken noodles", avgCost: "$20–40 per person", vibe: "The most famous street food stall in the world — cash only, expect queues of 1–2 hours" },
      { name: "Raan Jay Fai Alternative: Guay Tiew Kua Gai (Pratunam)", mustOrder: "Crispy fried chicken noodles", avgCost: "$3–6 per person", vibe: "Tiny plastic-stool restaurant — local legend, zero tourists, outstanding" },
      { name: "Gaggan Anand", mustOrder: "25-course progressive Indian emoji menu", avgCost: "$150–200 per person", vibe: "World's Top 50 restaurant, avant-garde and theatrical — book 3 months ahead online" }
    ],
    specificActivities: [
      { name: "Grand Palace + Wat Pho", cost: "$16 per person (Grand Palace, includes Wat Phra Kaew)", duration: "3–4 hours", tip: "Dress conservatively — free sarongs provided; combine with long-tail canal boat tour" },
      { name: "Rajadamnern Muay Thai Stadium", cost: "$35–50 per person", duration: "3 hours (5+ fights)", tip: "Fights every Mon/Wed/Sun at 6:30pm — buy tickets at the gate, skip the touts" },
      { name: "Ayutthaya Day Trip by Train", cost: "$2 train + $5 site entry", duration: "Full day", tip: "Local train from Hua Lamphong station; rent a tuk-tuk at Ayutthaya station for $15/day" },
      { name: "Wat Pho Thai Massage (Temple School)", cost: "$12 for 1 hour", duration: "1 hour", tip: "The massage school at Wat Pho is the original — better and more legitimate than street shops" }
    ],
    drinkPrices: { localBeer: "$1–3", cocktail: "$5–12", water: "$0.50–1" },
    foodPrices: { streetFood: "$1–4", midRestaurant: "$8–16", niceRestaurant: "$25–60" },
    seasonalPricing: {
      peak: { months: "Nov–Feb", note: "Cool season, best weather — most popular time, prices elevated", multiplier: 1.3 },
      shoulder: { months: "Mar–Apr", note: "Hot and dry — Songkran (Thai New Year water festival) in April is incredible", multiplier: 1.0 },
      off: { months: "May–Oct", note: "Rainy season — afternoon downpours, cheapest hotels, half the crowds", multiplier: 0.7 }
    }
  },
  {
    id: "phuket-thailand",
    name: "Phuket & Islands",
    country: "Thailand",
    airportCode: "HKT",
    flag: "🇹🇭",
    gradient: "linear-gradient(135deg, #00b4d8, #0077b6)",
    description: "Thailand's island paradise — turquoise Andaman Sea water, dramatic limestone karsts rising from the ocean, wild Full Moon Party scene on Koh Phangan, and the most photogenic beaches in Southeast Asia.",
    climate: "Tropical (best Nov–Apr on Andaman side)",
    language: "Thai (English in resort areas)",
    currency: "Thai Baht (THB) — $1 USD ≈ 35 THB",
    bestTime: "November – April",
    activities: ["beach", "nightlife", "water", "food"],
    vibe: "Island hopping paradise",
    hotelRange: { budget: 20, mid: 90, luxury: 450 },
    dailyBudget: { budget: 40, mid: 100, luxury: 280 },
    thingsToDo: [
      "Overnight ferry or catamaran to Koh Samui, Koh Phangan, or Koh Tao",
      "Full Moon Party on Koh Phangan (monthly — worth timing your trip)",
      "Day trip to Phi Phi Islands — snorkeling, cliff jumping, crystal coves",
      "James Bond Island (Khao Phing Kan) kayaking tour",
      "Scuba dive or freedive — some of Asia's best sites at Richelieu Rock",
      "Muay Thai show and Thai cooking class in Phuket Town",
      "Bangla Road in Patong for wild nightlife (for better or worse)",
      "Rent a longtail to find secret beaches on Railay Peninsula"
    ],
    foodMustTry: [
      "Massaman curry (rich, peanut-based, influenced by Persian flavors)",
      "Pad see ew (wide rice noodles in sweet soy sauce)",
      "Grilled whole fish with garlic, chili, and lime at a beach restaurant",
      "Roti with banana and condensed milk from a street vendor",
      "Fresh-picked coconut water straight from the shell"
    ],
    tips: [
      "Koh Tao is the world's cheapest place to get PADI open-water certified (~$250)",
      "Rent a scooter in Phuket — tuk-tuk drivers will massively overcharge tourists",
      "Book ferry+hotel combos for island hopping — saves money and planning stress"
    ],
    specificBeaches: [
      { name: "Maya Bay (Phi Phi Leh)", description: "The most beautiful bay in Thailand — The Beach movie was filmed here, with towering cliffs and turquoise water", tip: "Day trips from Phuket or Phi Phi Don; reopened after ecological restoration, now capped visitors" },
      { name: "Railay Beach (Krabi)", description: "Accessible only by boat — towering limestone cliffs, emerald water, rock climbing paradise", tip: "Long-tail from Ao Nang pier (30 min, $4 each way); stay overnight to have the beach to yourself at dawn" }
    ],
    specificClubs: [
      { name: "Illuzion (Bangla Road, Patong)", entryPrice: "Free–$15", vibe: "Phuket's biggest club, 5,000 capacity, fire shows, world-class sound system", tip: "Opens at 9pm but only gets going after 11pm; drink deals before midnight" },
      { name: "Full Moon Party (Koh Phangan)", entryPrice: "$15–20", vibe: "Monthly all-night beach party for 20,000+ people — a bucket-list experience", tip: "Find the date on fullmoonparty-thailand.com; take a pre-booked taxi back at 4am" },
      { name: "Catch Beach Club (Surin Beach)", entryPrice: "No cover, $8–15 drinks", vibe: "Sophisticated beach club in Phuket — sunsets, DJs, great cocktails, beautiful crowd", tip: "Arrive by 5pm for sunset — way more pleasant than Patong's madness" }
    ],
    specificRestaurants: [
      { name: "Savoey Restaurant (Phuket Town)", mustOrder: "Phuket-style crab curry and massaman beef", avgCost: "$12–20 per person", vibe: "Local institution, generous portions, authentic southern Thai flavors" },
      { name: "Roti Mataba (Phuket Town)", mustOrder: "Murtabak (stuffed roti with chicken and egg)", avgCost: "$3–7 per person", vibe: "Phuket Town Muslim-Thai street stall — best breakfast or late-night snack" },
      { name: "Lo Balcone (Surin Beach)", mustOrder: "Lobster in white wine and herb butter", avgCost: "$40–65 per person", vibe: "Romantic Italian on the beach, candlelit, excellent wine list" }
    ],
    specificActivities: [
      { name: "PADI Open Water Dive Course (Koh Tao)", cost: "$250–320 for full certification", duration: "3–4 days", tip: "Crystal Dive or Ban's Diving are the most reputable schools on the island" },
      { name: "Phi Phi Islands Speedboat Tour", cost: "$35–55 per person", duration: "Full day", tip: "Early morning tours (7am departure) have calmer seas and fewer boats at Maya Bay" },
      { name: "James Bond Island Kayak Tour", cost: "$45–65 per person", duration: "Full day", tip: "Paddling through sea caves and mangroves is even better than the island itself" },
      { name: "Muay Thai Class (Tiger Muay Thai, Chalong)", cost: "$20 for a 2-hour class", duration: "2 hours", tip: "Drop-in classes available daily; one of the world's top Muay Thai gyms" }
    ],
    drinkPrices: { localBeer: "$2–4", cocktail: "$6–12", water: "$0.50–1" },
    foodPrices: { streetFood: "$1–4", midRestaurant: "$8–18", niceRestaurant: "$25–55" },
    seasonalPricing: {
      peak: { months: "Dec–Jan", note: "Perfect weather, highest prices — Christmas/New Year adds 50%+ to rates", multiplier: 1.5 },
      shoulder: { months: "Nov, Feb–Apr", note: "Great weather, better value — April is hot but excellent for diving", multiplier: 1.0 },
      off: { months: "May–Oct", note: "Monsoon season — Andaman coast has rough seas; Koh Samui side is better", multiplier: 0.65 }
    }
  },
  {
    id: "tokyo-japan",
    name: "Tokyo",
    country: "Japan",
    airportCode: "NRT",
    flag: "🇯🇵",
    gradient: "linear-gradient(135deg, #e63946, #1a1a2e)",
    description: "The world's largest city is also its most orderly, safe, and mind-blowingly unique. Ancient shrines and neon-lit arcades coexist seamlessly — Tokyo delivers more surprises per city block than anywhere else on the planet.",
    climate: "Humid subtropical (cherry blossoms in March–April)",
    language: "Japanese (limited English outside tourist areas)",
    currency: "Japanese Yen (JPY) — $1 USD ≈ 157 JPY",
    bestTime: "March – May (cherry blossoms), October – November",
    activities: ["culture", "food", "nightlife"],
    vibe: "Future meets tradition",
    hotelRange: { budget: 40, mid: 130, luxury: 500 },
    dailyBudget: { budget: 60, mid: 140, luxury: 350 },
    thingsToDo: [
      "Explore Shibuya Crossing and Shibuya Sky observation deck",
      "Cherry blossom picnic (hanami) in Shinjuku Gyoen or Ueno Park",
      "Teamlab Borderless or Planets digital art museum",
      "Day trip to Kyoto — Fushimi Inari shrine, Arashiyama bamboo grove",
      "Akihabara electronics and anime district deep dive",
      "Izakaya bar-hopping in Shinjuku's Golden Gai (tiny 6-seat bars)",
      "Tsukiji Outer Market breakfast — fresh sushi and tamagoyaki",
      "Robot Restaurant show in Shinjuku (absurd and incredible)"
    ],
    foodMustTry: [
      "Ramen — each neighborhood has its own style; Ichiran for solo dining",
      "Omakase sushi at a counter in Ginza or Tsukiji (book weeks ahead)",
      "Takoyaki (octopus balls) from an Osaka-style street stall in Harajuku",
      "A5 Wagyu beef — melt-in-your-mouth marbled beef at a yakiniku grill",
      "Conveyor belt (kaiten) sushi for a $15 feast at Sushi no Musashi"
    ],
    tips: [
      "Get a Suica card for all trains, buses, and even convenience store purchases",
      "Japan is still largely cash-based — carry yen; 7-Eleven ATMs accept foreign cards",
      "Download Google Translate with Japanese downloaded for offline camera translation"
    ],
    specificBeaches: [],
    specificClubs: [
      { name: "Womb (Shibuya)", entryPrice: "$15–25", vibe: "Four floors, international headliners, most famous electronic club in Tokyo", tip: "Friday and Saturday nights only; buy tickets online to skip the queue" },
      { name: "Golden Gai (Shinjuku)", entryPrice: "No cover, $5–10 drinks", vibe: "200+ tiny bars in an alley — each seats 6–10 people, unique themed concept per bar", tip: "Just walk in anywhere that catches your eye — you'll end up in your best-ever bar conversation" },
      { name: "Bar High Five (Ginza)", entryPrice: "No cover, $18–25 cocktails", vibe: "Award-winning cocktail bar from master Hidetsugu Ueno — classic bartending perfection", tip: "Reserve ahead — only 12 seats; one of the world's truly great bars" }
    ],
    specificRestaurants: [
      { name: "Ichiran Ramen (Multiple Locations)", mustOrder: "Tonkotsu ramen, customized to your taste", avgCost: "$10–15 per person", vibe: "Solo dining booths — fill in a form to customize exactly how you want your bowl" },
      { name: "Tsukiji Outer Market (Breakfast)", mustOrder: "Fatty tuna sashimi and tamagoyaki", avgCost: "$15–25 per person", vibe: "Fish market stalls open 5am–noon; eat omakase at a 6-seat counter for $20" },
      { name: "Sukiyabashi Jiro (Ginza)", mustOrder: "Omakase (20-piece sushi tasting)", avgCost: "$300+ per person", vibe: "3 Michelin stars, the Jiro Dreams of Sushi restaurant — book 3 months ahead via hotel concierge" }
    ],
    specificActivities: [
      { name: "TeamLab Borderless Digital Museum", cost: "$30–35 per person", duration: "2–3 hours", tip: "Book online at least a week ahead — sells out on weekends. New location opened in Azabudai Hills." },
      { name: "Shibuya Sky Observation Deck", cost: "$18 per person", duration: "1 hour", tip: "Go at dusk — lights come on during your visit for the best combination of views" },
      { name: "Kyoto Day Trip (Fushimi Inari)", cost: "$14 Shinkansen + free shrine entry", duration: "Full day", tip: "Bullet train takes 2h15m from Tokyo; Fushimi Inari gates are best at 6am before tour groups" },
      { name: "Sumo Morning Practice (Sumida)", cost: "Free or $15 with Beya visit", duration: "2 hours", tip: "Morning practice (asageiko) at a sumo stable is open to visitors — book via your hotel" }
    ],
    drinkPrices: { localBeer: "$4–7", cocktail: "$12–20", water: "$1–2" },
    foodPrices: { streetFood: "$3–8", midRestaurant: "$12–25", niceRestaurant: "$40–100" },
    seasonalPricing: {
      peak: { months: "Mar–Apr (cherry blossoms)", note: "Hotels sell out a year ahead during sakura season — book extremely early", multiplier: 1.6 },
      shoulder: { months: "Oct–Nov, May–Jun", note: "Perfect weather, good availability, best time for most travelers", multiplier: 1.0 },
      off: { months: "Jul–Aug, Jan–Feb", note: "Summer is hot and humid; winter is dry and cold — both have lower prices", multiplier: 0.75 }
    }
  },
  {
    id: "hawaii-honolulu",
    name: "Hawaii / Honolulu",
    country: "USA",
    airportCode: "HNL",
    flag: "🇺🇸",
    gradient: "linear-gradient(135deg, #52b788, #00b4d8)",
    description: "The American tropical paradise — dramatic volcanic landscapes, world-class surf on the North Shore, luau traditions, and Waikiki's golden beach all on a US territory requiring no passport or currency exchange.",
    climate: "Tropical (warm year-round, 75–85°F)",
    language: "English & Hawaiian",
    currency: "US Dollar (USD)",
    bestTime: "April – May, September – November",
    activities: ["beach", "water", "hiking", "culture"],
    vibe: "Tropical USA",
    hotelRange: { budget: 90, mid: 250, luxury: 800 },
    dailyBudget: { budget: 100, mid: 220, luxury: 500 },
    thingsToDo: [
      "Hike Diamond Head crater for panoramic Oahu views",
      "Watch the sunrise from the top of Haleakalā volcano on Maui",
      "Surf lesson at Waikiki Beach (gentle waves, perfect for beginners)",
      "North Shore big wave watching in winter (Eddie Aikau Invitational)",
      "Day trip to Pearl Harbor and USS Arizona Memorial",
      "Road to Hana on Maui — 64 miles of rainforests, waterfalls, and sea cliffs",
      "Snorkel Hanauma Bay (book online ahead — entry capped)",
      "Luau dinner show at Paradise Cove or Old Lahaina Luau"
    ],
    foodMustTry: [
      "Poke bowl — fresh ahi tuna, rice, edamame, sesame oil, and sriracha",
      "Shave ice from Matsumoto's in Haleiwa (North Shore pilgrimage)",
      "Plate lunch (two-scoop rice, mac salad, kalua pork or chicken katsu)",
      "Spam musubi — grilled Spam on seasoned rice, wrapped in nori",
      "Loco moco — rice, hamburger patty, fried egg, and brown gravy"
    ],
    tips: [
      "Inter-island flights (Hawaiian Airlines) are the only practical way to island-hop",
      "Rent a car on every island — public transport is minimal outside Honolulu",
      "Book Hanauma Bay online up to two days before — entry is capped at 1,000/day"
    ],
    specificBeaches: [
      { name: "Lanikai Beach (Oahu)", description: "Calm, turquoise lagoon protected by the offshore Mokulua Islands — Hawaii's most beautiful beach", tip: "Very limited parking on Mokulua Drive; arrive before 7:30am or walk/bike from Kailua" },
      { name: "Hanauma Bay (Oahu)", description: "Marine nature preserve with incredible snorkeling — sea turtles, tropical fish, pristine coral", tip: "Book your time slot online 2 days in advance (opens at 7am exactly); $25 entry + $3 parking" }
    ],
    specificClubs: [
      { name: "RumFire (Waikiki)", entryPrice: "No cover", vibe: "Poolside beach bar and lounge at the Sheraton Waikiki, ocean views, great cocktails", tip: "Tuesday and Saturday have live Hawaiian music from 8–11pm — arrive by 7pm for a view seat" },
      { name: "Lulus Waikiki", entryPrice: "No cover", vibe: "Open-air beach bar and club right on the sand, live music nightly, fun and casual", tip: "No pretension here — great for a relaxed night without dress codes" },
      { name: "Wang Chung's (Honolulu)", entryPrice: "No cover", vibe: "Dive bar karaoke institution loved by locals — best cheap fun in Honolulu", tip: "Gets going after 10pm; $3 beers and surprisingly good karaoke setup" }
    ],
    specificRestaurants: [
      { name: "Ono Seafood (Kaimuki)", mustOrder: "Ahi poke bowl (shoyu style)", avgCost: "$12–18 per person", vibe: "Tiny counter poke shop, locals only, freshest fish in Honolulu — cash only" },
      { name: "Matsumoto's Shave Ice (Haleiwa)", mustOrder: "Rainbow shave ice with azuki beans and mochi", avgCost: "$4–7 per person", vibe: "Legendary North Shore institution, 40-min wait is worth it, great photo op" },
      { name: "The Pig and the Lady (Chinatown)", mustOrder: "Vietnamese-inspired pho and green papaya salad", avgCost: "$18–28 per person", vibe: "Honolulu's most creative restaurant — local chefs doing modern Southeast Asian" }
    ],
    specificActivities: [
      { name: "Diamond Head Crater Hike", cost: "$10 per car (reservation required online)", duration: "2 hours round trip", tip: "Reserve your parking spot online 2 days ahead; sunrise hike is otherworldly" },
      { name: "Surf Lesson (Waikiki Beach Boys)", cost: "$50–75 per person", duration: "1.5 hours", tip: "Waikiki's gentle long-period waves are ideal for beginners — almost everyone stands up" },
      { name: "Road to Hana (Maui)", cost: "Rental car ~$60/day", duration: "Full day or 2 days", tip: "Stay overnight in Hana to drive back early and avoid the reverse traffic" },
      { name: "Pearl Harbor (USS Arizona Memorial)", cost: "$1 boat tour (book online)", duration: "3–4 hours", tip: "Free entry to most museum areas; boat tour books out weeks ahead online" }
    ],
    drinkPrices: { localBeer: "$5–8", cocktail: "$12–18", water: "$2–4" },
    foodPrices: { streetFood: "$5–12", midRestaurant: "$20–35", niceRestaurant: "$50–100" },
    seasonalPricing: {
      peak: { months: "Dec–Mar, Jun–Aug", note: "Whale season (Dec–Mar) and summer — both very busy and expensive", multiplier: 1.4 },
      shoulder: { months: "Apr–May, Sep–Nov", note: "Best time — fewer tourists, lower prices, still perfect weather", multiplier: 1.0 },
      off: { months: "No true off-season", note: "Hawaii is popular year-round — biggest savings in late Sep/Oct and Apr/May", multiplier: 0.85 }
    }
  },
  {
    id: "dubrovnik-croatia",
    name: "Dubrovnik",
    country: "Croatia",
    airportCode: "DBV",
    flag: "🇭🇷",
    gradient: "linear-gradient(135deg, #e63946, #023e8a)",
    description: "The 'Pearl of the Adriatic' — a perfectly preserved medieval walled city perched above impossibly blue water. Known as the filming location for King's Landing in Game of Thrones and featuring some of the most dramatic coastal scenery in Europe.",
    climate: "Mediterranean (hot dry summers)",
    language: "Croatian (English widely spoken)",
    currency: "Euro (EUR) — $1 USD ≈ 0.92 EUR",
    bestTime: "May – June, September – October",
    activities: ["culture", "beach", "water", "nightlife"],
    vibe: "Game of Thrones meets Adriatic",
    hotelRange: { budget: 60, mid: 180, luxury: 600 },
    dailyBudget: { budget: 75, mid: 160, luxury: 380 },
    thingsToDo: [
      "Walk the 2km city walls at sunset — the most dramatic in Europe",
      "Game of Thrones filming locations tour (Lovrijenac Fortress = Red Keep)",
      "Cable car to Mount Srđ for panoramic views of the old city and islands",
      "Day trip by ferry to Lokrum Island — peacocks, nude beach, Game of Thrones museum",
      "Kayak along the city walls and sea caves",
      "Day trip to Hvar Island — Croatia's party hotspot with lavender fields",
      "Swim at Banje Beach or take a water taxi to hidden coves",
      "Elaphiti Islands day cruise by boat"
    ],
    foodMustTry: [
      "Black risotto (crni rižot) made with cuttlefish ink",
      "Grilled whole Adriatic fish with blitva (Swiss chard) and olive oil",
      "Oysters from the Ston saltpans (Europe's most sustainable oyster farm)",
      "Peka-style lamb or octopus (slow-cooked under a peka bell)",
      "Prošek (local sweet dessert wine) with local cheese"
    ],
    tips: [
      "July and August are insufferably crowded and expensive — May and September are far better",
      "Day-trippers from cruise ships flood the city 10am–5pm; explore in the early morning or evening",
      "Rent a car to explore the Pelješac Peninsula, Ston walls, and wine country"
    ],
    specificBeaches: [
      { name: "Banje Beach (Old Town)", description: "Pebble beach right outside the city walls with incredible views of the old town", tip: "Entrance free or buy a lounger from Banje Beach Club for $10 including drink credit" },
      { name: "Sveti Jakov Beach", description: "Smaller, less crowded cove a 15-min walk from the old town — local favorite with a café", tip: "Steps down the cliff to reach it; very clear water, great for snorkeling" }
    ],
    specificClubs: [
      { name: "Banje Beach Club", entryPrice: "Free–$15", vibe: "Dubrovnik's premier beach club and nightspot — views of the old town from the dance floor", tip: "Beach club by day, club after dark — transitions around 10pm, lines start at 9:30pm" },
      { name: "Culture Club Revelin (Fort Revelin)", entryPrice: "$20–35", vibe: "Club inside a 16th-century fort — unique historic-meets-nightlife setting", tip: "Friday and Saturday only, June–September; book tickets online to guarantee entry" },
      { name: "Buža Bar ('Hole in the Wall')", entryPrice: "No cover", vibe: "Legendary cliff bar outside the city walls — drinks on the rocks over the Adriatic", tip: "Two Buža bars exist — Buža 2 has the best view; cash only, go at sunset" }
    ],
    specificRestaurants: [
      { name: "Konoba Ogigija", mustOrder: "Black risotto with cuttlefish and Adriatic grilled fish", avgCost: "$30–45 per person", vibe: "Inside the old town walls, traditional Dalmatian, excellent local wines" },
      { name: "Nishta (Vegetarian)", mustOrder: "Tofu steak with Dalmatian herbs and vegetables", avgCost: "$20–30 per person", vibe: "Best vegetarian restaurant in Croatia — even meat-eaters love it, small and cozy" },
      { name: "Restaurant 360°", mustOrder: "Tasting menu with Adriatic seafood", avgCost: "$80–120 per person", vibe: "Romantic terrace on the city walls — Michelin-recommended, reserve 2 weeks ahead" }
    ],
    specificActivities: [
      { name: "City Walls Walk", cost: "$35 per person", duration: "2 hours", tip: "Go at 8am (opening) for empty walls and best light — gets packed by 10am" },
      { name: "Game of Thrones Tour", cost: "$25–45 per person (guided)", duration: "2 hours", tip: "Lovrijenac Fortress (the Red Keep) alone is worth the separate €10 entry — great views" },
      { name: "Sea Kayaking Around the Walls", cost: "$45–65 per person", duration: "3 hours", tip: "Morning tours have calmer seas; paddling under the walls is a truly unique perspective" },
      { name: "Hvar Day Trip by Ferry", cost: "$12 ferry round trip", duration: "Full day", tip: "Book the fast catamaran (2 hrs vs 2.5 hrs for car ferry); Hvar town is beautiful for dinner" }
    ],
    drinkPrices: { localBeer: "$4–6", cocktail: "$10–16", water: "$2–4" },
    foodPrices: { streetFood: "$5–10", midRestaurant: "$20–35", niceRestaurant: "$50–90" },
    seasonalPricing: {
      peak: { months: "Jul–Aug", note: "Suffocatingly crowded — cruise ships dump 10,000+ day-trippers daily", multiplier: 1.8 },
      shoulder: { months: "May–Jun, Sep–Oct", note: "The only sensible time to visit — warm, swimmable, manageable", multiplier: 1.0 },
      off: { months: "Nov–Apr", note: "Most restaurants and hotels close — a ghost town, very affordable", multiplier: 0.5 }
    }
  },
  {
    id: "las-vegas-usa",
    name: "Las Vegas",
    country: "USA",
    airportCode: "LAS",
    flag: "🇺🇸",
    gradient: "linear-gradient(135deg, #7209b7, #f72585)",
    description: "The adult playground capital of the world — a sensory overload of mega-casinos, world-class restaurants run by celebrity chefs, mind-blowing entertainment and residencies, and a nightclub scene that goes until well past sunrise.",
    climate: "Desert (scorching summers, mild winters)",
    language: "English",
    currency: "US Dollar (USD)",
    bestTime: "March – May, October – November",
    activities: ["nightlife", "food", "culture"],
    vibe: "Adult playground",
    hotelRange: { budget: 30, mid: 130, luxury: 500 },
    dailyBudget: { budget: 80, mid: 200, luxury: 600 },
    thingsToDo: [
      "Walk and gawk the entire Las Vegas Strip at night",
      "See a residency show — Sphere by U2, Adele, or Katy Perry",
      "Dine at a Gordon Ramsay, Nobu, or Guy Savoy restaurant",
      "Club night at Zouk, Omnia, XS, or Hakkasan",
      "Day trip to the Grand Canyon (South Rim by bus/helicopter)",
      "Red Rock Canyon National Conservation Area — hiking and rock climbing",
      "Fremont Street Experience — old Vegas under the LED canopy",
      "Spend an afternoon at the Hoover Dam and Lake Mead"
    ],
    foodMustTry: [
      "A proper all-you-can-eat buffet at Wynn or Aria (they're worth it)",
      "Half-price sushi happy hour at most casino bars, 4–7pm",
      "Secret burgers at In-N-Out on the Strip (3625 Las Vegas Blvd)",
      "High-end Japanese omakase at Nobu at Caesars Palace",
      "Craft cocktails at the Chandelier Bar (three-story bar inside the Cosmopolitan)"
    ],
    tips: [
      "Hotels are cheap Sunday–Thursday to get you there; they make money in the casino",
      "Resort fees ($30–50/night) are added on top of room rates — factor these in",
      "Take Uber between Strip hotels — it's faster than walking the deceptively long distances"
    ],
    specificBeaches: [],
    specificClubs: [
      { name: "XS Nightclub (Encore)", entryPrice: "$30–50 (guest list free before midnight)", vibe: "Outdoor-indoor mega-club with pool, gold decor, and world-class DJs — most famous club in Vegas", tip: "Join the free guest list on their website; Fridays are best; bottle service is very expensive" },
      { name: "Omnia (Caesars Palace)", entryPrice: "$30–50", vibe: "Kinetic chandelier, rooftop terrace, multi-room layout — the most theatrical club experience", tip: "Saturday nights have biggest-name DJs; terrace is best for taking a break from the main room" },
      { name: "Hakkasan (MGM Grand)", entryPrice: "$30–50", vibe: "Asian-inspired luxury club, 80,000 sq ft on 5 levels — consistently books the world's top DJs", tip: "Check who's playing — a bad DJ night here is $50 wasted; great DJ nights are legendary" }
    ],
    specificRestaurants: [
      { name: "In-N-Out Burger (Strip location)", mustOrder: "Double-Double Animal Style with cheese fries", avgCost: "$8–12 per person", vibe: "Open until 1:30am on weekends — best late-night value on the Strip" },
      { name: "Nobu (Hard Rock Hotel)", mustOrder: "Black cod with miso and yellowtail jalapeño sashimi", avgCost: "$60–100 per person", vibe: "Celebrity sighting restaurant — beautiful Japanese-Peruvian fusion, reliably excellent" },
      { name: "Wynn Buffet", mustOrder: "Lobster, snow crab legs, and carved prime rib", avgCost: "$50–65 per person (all-inclusive)", vibe: "Best buffet on the Strip — live cooking stations, dessert display is legendary" }
    ],
    specificActivities: [
      { name: "The Sphere (Immersive Experience)", cost: "$49–199 per person", duration: "1.5 hours", tip: "Book well in advance — incredible 16K resolution LED dome, genuinely life-changing display" },
      { name: "Grand Canyon Helicopter Tour", cost: "$250–450 per person", duration: "4 hours total", tip: "Papillon Grand Canyon is the most reputable; includes a champagne landing at the canyon floor" },
      { name: "Red Rock Canyon Hike", cost: "$15 per car + free hiking", duration: "3–4 hours", tip: "Calico Hills trail is the best intro hike — 20 min from the Strip, stunning red sandstone" },
      { name: "Penn & Teller Show (Rio)", cost: "$75–125 per person", duration: "2 hours", tip: "Stick around after — they come out and meet every single audience member" }
    ],
    drinkPrices: { localBeer: "$8–12", cocktail: "$15–25", water: "$3–5" },
    foodPrices: { streetFood: "$8–15", midRestaurant: "$25–50", niceRestaurant: "$80–200" },
    seasonalPricing: {
      peak: { months: "Mar (March Madness), Dec–Jan (NYE), major fight weekends", note: "Hotel prices quintuple for major events — check the calendar", multiplier: 2.5 },
      shoulder: { months: "Apr–May, Oct–Nov", note: "Perfect weather, great deals — the ideal time to visit Vegas", multiplier: 1.0 },
      off: { months: "Jun–Aug", note: "Extreme heat (115°F+) keeps visitor numbers down — cheapest room rates of the year", multiplier: 0.7 }
    }
  },
  {
    id: "miami-usa",
    name: "Miami",
    country: "USA",
    airportCode: "MIA",
    flag: "🇺🇸",
    gradient: "linear-gradient(135deg, #f72585, #fb8500)",
    description: "Where Latin American rhythm meets Art Deco glamour on the most photogenic strip of urban beach on the planet. South Beach's pastel buildings, Wynwood's murals, and the Brickell skyline make Miami feel like nowhere else in America.",
    climate: "Tropical (warm year-round; hurricane season Jun–Nov)",
    language: "English & Spanish",
    currency: "US Dollar (USD)",
    bestTime: "November – April",
    activities: ["beach", "nightlife", "food", "culture"],
    vibe: "South American NYC",
    hotelRange: { budget: 90, mid: 220, luxury: 700 },
    dailyBudget: { budget: 90, mid: 200, luxury: 500 },
    thingsToDo: [
      "South Beach — sunbathe, people-watch, and soak in Art Deco architecture",
      "Wynwood Walls — the world's most famous outdoor street art museum",
      "Explore Little Havana: Calle Ocho, domino parks, and cafecito culture",
      "Club night on South Beach — LIV at Fontainebleau, E11even, or Story",
      "Day trip to the Everglades by airboat",
      "Design District galleries and upscale shopping",
      "Bayside Marketplace and a boat tour of Star Island mansions",
      "Art Basel Miami Beach (December) — world's biggest art fair"
    ],
    foodMustTry: [
      "Cuban sandwich (media noche) from Versailles Restaurant in Little Havana",
      "Stone crab claws (in season Oct–May) with mustard sauce at Joe's Stone Crab",
      "Ceviche and tiradito at a Peruvian-Japanese Nikkei restaurant",
      "Fresh-squeezed sugar cane juice and pastelitos from Calle Ocho bakeries",
      "Churrasco (Brazilian steakhouse) at an all-you-can-eat rodízio"
    ],
    tips: [
      "South Beach is walkable; everywhere else requires Uber — Miami has no real metro",
      "Parking in South Beach costs $3–4/hr minimum — Uber is usually cheaper",
      "Avoid July and August — 95°F heat plus 95% humidity is brutal; hurricane risk too"
    ],
    specificBeaches: [
      { name: "South Beach (SoBe)", description: "The iconic Art Deco beach — beautiful lifeguard towers, crystal-clear water, people-watching paradise", tip: "Park at 12th Street or 5th Street public lots; arrive before 10am on weekends" },
      { name: "Crandon Park Beach (Key Biscayne)", description: "Calmer, family-friendly alternative to South Beach — cleaner water and more space", tip: "Take the Rickenbacker Causeway; $5 parking; great for snorkeling near the reef" }
    ],
    specificClubs: [
      { name: "LIV (Fontainebleau Hotel)", entryPrice: "$30–60", vibe: "Miami's most famous club — sprawling, theatrical, celebrity-filled, world-class DJs every night", tip: "Guest list online (free for ladies, $20–30 for guys); Friday night is best" },
      { name: "E11even (Downtown Miami)", entryPrice: "$30–50", vibe: "24/7 ultra-club — four floors, multiple stages, entertainment acts, never closes", tip: "Open after other clubs close (4am–noon crowd is the most unique Miami experience)" },
      { name: "Nikki Beach Miami (South Beach)", entryPrice: "$20–40 day/night", vibe: "Legendary beach club brand — daytime pool party transforms into club at sunset on weekends", tip: "Sunday champagne brunch is a Miami institution (11am–5pm)" }
    ],
    specificRestaurants: [
      { name: "Versailles Restaurant (Little Havana)", mustOrder: "Cuban sandwich (media noche) and café cubano", avgCost: "$12–18 per person", vibe: "The heart of Cuban Miami — enormous, lively, always packed with locals and celebrities" },
      { name: "Joe's Stone Crab (South Beach)", mustOrder: "Stone crab claws with mustard sauce (in season Oct–May)", avgCost: "$60–90 per person", vibe: "Miami institution since 1913 — dress nicely, expect a wait, worth every cent" },
      { name: "Coyo Taco (Wynwood)", mustOrder: "Al pastor tacos and mezcal margarita", avgCost: "$15–22 per person", vibe: "Late-night Wynwood staple open until 5am on weekends — best post-gallery tacos" }
    ],
    specificActivities: [
      { name: "Wynwood Walls Street Art Tour", cost: "Free (self-guided) or $25 guided", duration: "1.5 hours", tip: "Thursday–Sunday evenings when the galleries and bars are all open simultaneously" },
      { name: "Everglades Airboat Tour", cost: "$30–55 per person", duration: "1.5 hours + drive", tip: "Coopertown Airboats is 45 min from Miami, open daily — gators guaranteed" },
      { name: "Art Basel Miami Beach (December)", cost: "$35–60 per person", duration: "Full day", tip: "Main show requires tickets; numerous satellite fairs like Scope and NADA are free" },
      { name: "Biscayne Bay Boat Tour (Star Island)", cost: "$35 per person (shared), $200+ private", duration: "1.5 hours", tip: "See celebrity mansions on Star Island and Fisher Island from the water" }
    ],
    drinkPrices: { localBeer: "$5–8", cocktail: "$12–18", water: "$2–4" },
    foodPrices: { streetFood: "$5–10", midRestaurant: "$20–35", niceRestaurant: "$60–120" },
    seasonalPricing: {
      peak: { months: "Dec–Apr", note: "Snow-bird season — best weather, highest hotel prices", multiplier: 1.5 },
      shoulder: { months: "Oct–Nov, May–Jun", note: "Warm, less crowded, reasonable prices", multiplier: 1.0 },
      off: { months: "Jul–Sep", note: "Hurricane season + brutal heat — cheapest prices but real risk", multiplier: 0.65 }
    }
  },
  {
    id: "new-orleans-usa",
    name: "New Orleans",
    country: "USA",
    airportCode: "MSY",
    flag: "🇺🇸",
    gradient: "linear-gradient(135deg, #7209b7, #fcbf49)",
    description: "The most unique city in America — a riotous gumbo of French, Spanish, African, and Caribbean cultures that shows up in every corner: the jazz that spills from every bar, the food that blows every other American city out of the water, and a party culture that is utterly in its own league.",
    climate: "Humid subtropical (hot, muggy summers; mild winters)",
    language: "English (with a very unique New Orleans accent)",
    currency: "US Dollar (USD)",
    bestTime: "October – May (Mardi Gras is Feb/March)",
    activities: ["nightlife", "food", "culture"],
    vibe: "America's most unique city",
    hotelRange: { budget: 60, mid: 140, luxury: 450 },
    dailyBudget: { budget: 70, mid: 150, luxury: 350 },
    thingsToDo: [
      "Bar crawl on Bourbon Street (touristy but unavoidable on the first night)",
      "Find live jazz on Frenchmen Street in the Marigny (the local alternative)",
      "Second line parade — follow a jazz brass band through the streets on Sunday",
      "Swamp tour by airboat or kayak from the edge of the city",
      "Explore the Garden District's antebellum mansions and Lafayette Cemetery",
      "Visit the National WWII Museum — genuinely one of the best museums in the US",
      "Mardi Gras — experience the actual celebration, not just Bourbon Street",
      "Haunted New Orleans walking tour (the city has a dark and fascinating history)"
    ],
    foodMustTry: [
      "Beignets and café au lait at Café Du Monde at 2am (open 24 hours)",
      "Gumbo (choose between file/okra style; Dooky Chase's is legendary)",
      "A po'boy — shrimp or oyster, dressed (with lettuce, tomato, mayo) on French bread",
      "Chargrilled oysters at Drago's or Acme Oyster House",
      "Sazerac cocktail — the official cocktail of New Orleans (rye, Peychaud's bitters, absinthe)"
    ],
    tips: [
      "The French Quarter and Marigny are walkable; the rest of the city needs Uber/Lyft",
      "Hurricane season runs June–November but the city rarely evacuates for less than a Cat 3",
      "Book Mardi Gras accommodations a year in advance — the city completely sells out"
    ],
    specificBeaches: [],
    specificClubs: [
      { name: "Tipitina's (Uptown)", entryPrice: "$10–20", vibe: "New Orleans' legendary music venue — funk, jazz, brass bands, and local legends play here", tip: "Check the calendar — Professor Longhair's portrait watches over the best shows in the city" },
      { name: "d.b.a. (Frenchmen Street)", entryPrice: "No cover most nights", vibe: "The best live music bar on Frenchmen Street — brass bands, jazz, soul every night", tip: "Start bar-hopping Frenchmen Street at 10pm and let the music guide you from door to door" },
      { name: "Bourbon Heat (Bourbon Street)", entryPrice: "No cover", vibe: "Classic Bourbon Street bar — three floors, balcony overlooking the action, cheap grenades", tip: "Touristy but fun on night one; after that, explore Frenchmen Street for real New Orleans" }
    ],
    specificRestaurants: [
      { name: "Café Du Monde", mustOrder: "Beignets (3 for $4) and café au lait", avgCost: "$5–10 per person", vibe: "24/7 New Orleans institution in Jackson Square — powdered sugar everywhere, unforgettable" },
      { name: "Dooky Chase's Restaurant", mustOrder: "Gumbo ya ya and fried chicken", avgCost: "$20–35 per person", vibe: "Civil rights-era institution — Leah Chase cooked for every president since Nixon" },
      { name: "Drago's Seafood Restaurant", mustOrder: "Chargrilled oysters with garlic butter and parmesan", avgCost: "$25–40 per person", vibe: "They invented chargrilled oysters — the original and still the best" }
    ],
    specificActivities: [
      { name: "Frenchmen Street Jazz Crawl", cost: "Free (buy drinks)", duration: "3+ hours", tip: "Start at 10pm, walk between d.b.a., Spotted Cat, and Snug Harbor — no cover, incredible music" },
      { name: "National WWII Museum", cost: "$32 per person", duration: "4–5 hours", tip: "One of America's best museums — genuinely moving; plan to spend a full day" },
      { name: "Swamp Tour (Honey Island Swamp)", cost: "$25–45 per person", duration: "2.5 hours", tip: "Honey Island Swamp is the best operator — 1 hour from the city, wild alligators guaranteed" },
      { name: "Second Line Parade (Sunday)", cost: "Free (tip the band)", duration: "1–2 hours", tip: "Second lines happen most Sundays year-round in different neighborhoods — Google 'NOLA second line' for the schedule" }
    ],
    drinkPrices: { localBeer: "$4–7", cocktail: "$8–14", water: "$2–3" },
    foodPrices: { streetFood: "$4–8", midRestaurant: "$18–30", niceRestaurant: "$45–80" },
    seasonalPricing: {
      peak: { months: "Feb–Mar (Mardi Gras), Apr (Jazz Fest)", note: "Book accommodation 12 months ahead — city sells out entirely during Mardi Gras", multiplier: 2.0 },
      shoulder: { months: "Oct–Jan, May", note: "Best time — Jazz Fest is May, Halloween is legendary, mild winters", multiplier: 1.0 },
      off: { months: "Jun–Sep", note: "Brutal heat and humidity plus hurricane risk — significant discount but uncomfortable", multiplier: 0.65 }
    }
  }
];

// ============================================================
// DESTINATION IMAGES (Unsplash)
// ============================================================
const DESTINATION_IMAGES = {
  'cancun-mexico':           'https://images.unsplash.com/photo-1552074284-5e88ef1aef18?auto=format&fit=crop&w=800&q=80',
  'cabo-san-lucas':          'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80',
  'tulum-mexico':            'https://images.unsplash.com/photo-1537953773345-d172ccf13cf4?auto=format&fit=crop&w=800&q=80',
  'puerto-rico-san-juan':    'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=800&q=80',
  'jamaica-montego-bay':     'https://images.unsplash.com/photo-1559494007-9f5847c49d94?auto=format&fit=crop&w=800&q=80',
  'aruba':                   'https://images.unsplash.com/photo-1586861203927-800a5acdcc4d?auto=format&fit=crop&w=800&q=80',
  'punta-cana-dr':           'https://images.unsplash.com/photo-1614094082869-cd4e4b2905c7?auto=format&fit=crop&w=800&q=80',
  'costa-rica-san-jose':     'https://images.unsplash.com/photo-1518259102261-b40117eabbc9?auto=format&fit=crop&w=800&q=80',
  'medellin-colombia':       'https://images.unsplash.com/photo-1599458252573-56ae36120de1?auto=format&fit=crop&w=800&q=80',
  'cartagena-colombia':      'https://images.unsplash.com/photo-1598112956566-1c8e2b43ae2c?auto=format&fit=crop&w=800&q=80',
  'barcelona-spain':         'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=800&q=80',
  'ibiza-spain':             'https://images.unsplash.com/photo-1573551088709-53e82e3b9cf0?auto=format&fit=crop&w=800&q=80',
  'lisbon-portugal':         'https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?auto=format&fit=crop&w=800&q=80',
  'amsterdam-netherlands':   'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=800&q=80',
  'prague-czech-republic':   'https://images.unsplash.com/photo-1592906209472-a36b1f3782ef?auto=format&fit=crop&w=800&q=80',
  'greece-athens-santorini': 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=800&q=80',
  'bali-indonesia':          'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
  'bangkok-thailand':        'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
  'phuket-thailand':         'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=800&q=80',
  'tokyo-japan':             'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
  'hawaii-honolulu':         'https://images.unsplash.com/photo-1505852679233-d9fd70aff56d?auto=format&fit=crop&w=800&q=80',
  'dubrovnik-croatia':       'https://images.unsplash.com/photo-1555990538-c4de9ac6c59c?auto=format&fit=crop&w=800&q=80',
  'las-vegas-usa':           'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?auto=format&fit=crop&w=800&q=80',
  'miami-usa':               'https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&w=800&q=80',
  'new-orleans-usa':         'https://images.unsplash.com/photo-1568989765572-5a9e6f56bab8?auto=format&fit=crop&w=800&q=80',
};

// ============================================================
// WEATHER DATA — per destination, per season
// ============================================================
const WEATHER_DATA = {
  'cancun-mexico':           { peak: '72–82°F · Sunny & dry · Low humidity · Perfect beach weather', shoulder: '80–88°F · Warm with brief showers · Still excellent', off: '86–95°F · Hot, humid & stormy · Hurricane risk Jun–Oct' },
  'cabo-san-lucas':          { peak: '65–82°F · Sunny & dry · Cool evenings · Ideal', shoulder: '75–90°F · Warm, minimal rain · Very good', off: '88–100°F · Scorching heat · Humid · Tropical storms possible' },
  'tulum-mexico':            { peak: '72–84°F · Low humidity · Sunny · Perfect', shoulder: '80–88°F · Warm · Light afternoon showers', off: '86–93°F · Hot & muggy · Heavy afternoon rain · Hurricane risk' },
  'puerto-rico-san-juan':    { peak: '75–85°F · Trade winds keep it comfortable · Low rain', shoulder: '78–86°F · Warm & mostly sunny · Occasional showers', off: '82–90°F · Hot · Hurricane season Jul–Oct · Cheaper flights' },
  'jamaica-montego-bay':     { peak: '75–85°F · Low humidity · Sunny · Perfect beach weather', shoulder: '80–88°F · Warm, light rain possible · Still great', off: '84–92°F · Hot & humid · Hurricane risk Aug–Oct' },
  'aruba':                   { peak: '80–84°F · Always sunny · Outside hurricane belt · Year-round great', shoulder: '80–84°F · Consistently sunny · Wind keeps it cool', off: '80–84°F · Still excellent · Aruba rarely gets hurricanes' },
  'punta-cana-dr':           { peak: '75–84°F · Sunny · Low humidity · Ideal', shoulder: '80–88°F · Warm · Brief afternoon showers', off: '84–92°F · Hot & humid · Hurricane risk · Heavy rain possible' },
  'costa-rica-san-jose':     { peak: '68–82°F · Dry season · Sunny · Best time to visit', shoulder: '70–82°F · Start of green season · Mornings sunny · Afternoon rain', off: '70–80°F · Rainy season · Lush but very wet · Cheaper' },
  'medellin-colombia':       { peak: '60–75°F · "City of Eternal Spring" · Comfortable year-round', shoulder: '62–75°F · Slightly more rain · Still very pleasant', off: '65–75°F · Rainy season · Can be overcast · Still mild' },
  'cartagena-colombia':      { peak: '80–88°F · Dry & breezy · Low humidity · Best weather', shoulder: '82–90°F · Hot · Some rain · Still enjoyable', off: '82–90°F · Hot & humid · Heavy rain · But beach still works' },
  'barcelona-spain':         { peak: '65–82°F · Sunny · Crowded but beautiful · Perfect Mediterranean', shoulder: '55–72°F · Warm days, cool evenings · Fewer tourists', off: '45–60°F · Cool & sometimes rainy · Great for city sightseeing' },
  'ibiza-spain':             { peak: '72–90°F · Hot & sunny · Peak party season', shoulder: '60–75°F · Warm · Quieter · Clubs still open', off: '50–62°F · Cool · Most clubs closed · Off-season ghost town' },
  'lisbon-portugal':         { peak: '65–82°F · Sunny & warm · Minimal rain · Best time', shoulder: '55–72°F · Mild · Some rain · Fewer crowds', off: '48–60°F · Mild winters (rarely freezing) · Rainy but charming' },
  'amsterdam-netherlands':   { peak: '60–75°F · Long sunny days · Canals buzzing · Best time', shoulder: '45–65°F · Cool · Occasional rain · Locals\' favorite', off: '35–48°F · Cold & rainy · Cozy cafés · Very few tourists' },
  'prague-czech-republic':   { peak: '65–80°F · Warm · Sunny · Very crowded', shoulder: '45–65°F · Cool · Beautiful fall colors · Fewer crowds', off: '28–40°F · Cold · Can snow · Magical Christmas markets' },
  'greece-athens-santorini': { peak: '78–92°F · Hot & sunny · Crowded · Book way ahead', shoulder: '62–78°F · Warm · Perfect · Fewer tourists', off: '48–62°F · Mild winters · Some rain · Very quiet' },
  'bali-indonesia':          { peak: '75–85°F · Dry season · Low humidity · Sunny · Perfect', shoulder: '78–86°F · Shoulder of wet season · Some afternoon rain', off: '78–86°F · Wet season · Heavy daily rain · Very lush · Cheap' },
  'bangkok-thailand':        { peak: '82–95°F · Dry & hot · Sunny · Best for sightseeing', shoulder: '82–95°F · Transition · Occasional rain', off: '82–95°F · Monsoon · Heavy daily rain but short bursts · Very cheap' },
  'phuket-thailand':         { peak: '78–90°F · Dry season · Calm sea · Perfect beach weather', shoulder: '80–90°F · Early/late monsoon · Mixed', off: '80–90°F · Monsoon (May–Oct) · Rough seas · Heavy rain · Cheap' },
  'tokyo-japan':             { peak: '65–80°F (spring) / 70–85°F (fall) · Cherry blossoms/foliage · Ideal', shoulder: '50–70°F · Cool · Shoulder crowds', off: '25–45°F · Cold · Snow possible · Beautiful but bundle up' },
  'hawaii-honolulu':         { peak: '75–85°F · Dry season · Lower humidity · Sunny · Best weather', shoulder: '72–82°F · Warm with occasional showers · Still great', off: '70–80°F · "Rainy" season · Brief showers · Still paradise' },
  'dubrovnik-croatia':       { peak: '75–88°F · Hot & sunny · Peak crowds · Book ahead', shoulder: '60–78°F · Warm · Beautiful · Far fewer tourists', off: '45–58°F · Mild · Some rain · Very quiet · Cheap' },
  'las-vegas-usa':           { peak: '70–82°F (spring) / 65–78°F (fall) · Perfect · Not too hot', shoulder: '55–70°F · Cool evenings · Comfortable', off: '95–108°F (summer) · Brutal desert heat · Indoor A/C life' },
  'miami-usa':               { peak: '72–82°F · Dry season · Low humidity · Perfect · Sunny', shoulder: '80–88°F · Warm · Some afternoon storms', off: '85–95°F · Hot & very humid · Hurricane risk Aug–Oct · Stormy' },
  'new-orleans-usa':         { peak: '55–72°F · Cool & comfortable · Mardi Gras season · Lively', shoulder: '65–80°F · Warm · Occasional rain', off: '88–95°F · Hot & oppressively humid · Afternoon thunderstorms' },
};

// ============================================================
// COLOR PALETTE — One per user
// ============================================================
const USER_COLORS = ['#e63946', '#2a9d8f', '#e9c46a', '#7209b7', '#f4a261', '#023e8a'];

// ============================================================
// APP STATE
// ============================================================
let db = null;
let currentUser = null;       // { id, name, airport, color }
let allUsers = {};             // { userId: userData }
let activeDestinations = {};  // { destId: destData }
let allVotes = {};             // { destId_userId: voteData }
let allComments = {};          // { commentId: commentData }
let allDeals = {};             // { dealId: dealData }
let allDateSuggestions = {};   // { suggestionId: suggestionData }
let activeFilter = 'all';
let openCommentSections = new Set(); // destIds with expanded comments
let openDealSections = new Set();    // destIds with expanded deals

// Currently active deal modal target
let activeDealDestId = null;

// onSnapshot unsubscribers
let unsubDestinations = null;
let unsubVotes = null;
let unsubComments = null;
let unsubUsers = null;
let unsubDeals = null;
let unsubDateSuggestions = null;

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

function generateUUID() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for older environments
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

function timeAgo(timestamp) {
  if (!timestamp) return '';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60)  return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hr ago`;
  return `${Math.floor(seconds / 86400)} days ago`;
}

function buildFlightURL(fromCode, toCode) {
  return `https://www.google.com/travel/flights?q=Flights+from+${fromCode}+to+${toCode}`;
}

function getActivityLabel(key) {
  const map = { beach: 'Beach', nightlife: 'Nightlife', hiking: 'Hiking', food: 'Food', water: 'Water Sports', culture: 'Culture' };
  return map[key] || key;
}

function getActivityEmoji(key) {
  const map = { beach: '🏖️', nightlife: '🎉', hiking: '🥾', food: '🍜', water: '🤿', culture: '🏛️' };
  return map[key] || '';
}

function sanitizeHTML(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

function formatBudget(min, mid, max) {
  return `$${min}–$${max}`;
}

function buildAccommodationURLs(destName) {
  const enc = encodeURIComponent(destName);
  // Get agreed-upon / most-voted date suggestion
  const dates = getAgreedDates();
  const checkIn  = dates ? dates.startDate : '';
  const checkOut = dates ? dates.endDate   : '';

  const bookingURL = checkIn && checkOut
    ? `https://www.booking.com/searchresults.html?ss=${enc}&checkin=${checkIn}&checkout=${checkOut}`
    : `https://www.booking.com/searchresults.html?ss=${enc}`;

  const airbnbURL = checkIn && checkOut
    ? `https://www.airbnb.com/s/${enc}/homes?checkin=${checkIn}&checkout=${checkOut}`
    : `https://www.airbnb.com/s/${enc}/homes`;

  const hostelworldURL = `https://www.hostelworld.com/search?search_keywords=${enc}`;

  return { bookingURL, airbnbURL, hostelworldURL };
}

function getAgreedDates() {
  // Return the date suggestion with the most ✅ votes, or null
  const suggestions = Object.values(allDateSuggestions);
  if (!suggestions.length) return null;

  let best = null;
  let bestScore = -1;

  suggestions.forEach(s => {
    const votes = s.votes || {};
    const yesCount = Object.values(votes).filter(v => v === 'yes').length;
    if (yesCount > bestScore) {
      bestScore = yesCount;
      best = s;
    }
  });

  return best && bestScore > 0 ? { startDate: best.startDate, endDate: best.endDate } : null;
}

function getSeasonalStatus(dest) {
  // Returns { status: 'peak'|'shoulder'|'off', label: '...' } based on agreed dates
  if (!dest.seasonalPricing) return null;
  const dates = getAgreedDates();
  if (!dates) return null;

  // Get the month of the start date
  const month = new Date(dates.startDate + 'T12:00:00').getMonth(); // 0=Jan
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const mName = monthNames[month];

  const { peak, shoulder, off } = dest.seasonalPricing;

  function monthsMatch(monthsStr, mName) {
    if (!monthsStr) return false;
    return monthsStr.includes(mName);
  }

  if (monthsMatch(peak.months, mName)) {
    return { status: 'peak', label: `⚠️ Peak season — ${peak.note}` };
  }
  if (monthsMatch(shoulder.months, mName)) {
    return { status: 'shoulder', label: `✅ Great time to visit — ${shoulder.note}` };
  }
  if (monthsMatch(off.months, mName)) {
    return { status: 'off', label: `ℹ️ Off season — ${off.note}` };
  }
  return null;
}

function getDealTypeEmoji(type) {
  const map = { flight: '✈️', hotel: '🏨', airbnb: '🏡', activity: '🎯', other: '🎟️' };
  return map[type] || '🎟️';
}

// ============================================================
// FIREBASE INITIALIZATION
// ============================================================

function initFirebase() {
  try {
    firebase.initializeApp(FIREBASE_CONFIG);
    db = firebase.firestore();
    db.enablePersistence().catch(err => {
      if (err.code !== 'failed-precondition' && err.code !== 'unimplemented') {
        console.error('Persistence error:', err);
      }
    });

    // Monitor online/offline state
    db.collection('_health').onSnapshot(
      () => { document.getElementById('offline-banner').classList.add('hidden'); },
      () => { document.getElementById('offline-banner').classList.remove('hidden'); }
    );

    console.log('✅ Firebase initialized');
  } catch (err) {
    console.error('Firebase init failed:', err);
    showFirebaseError();
  }
}

function showFirebaseError() {
  const banner = document.getElementById('offline-banner');
  banner.querySelector('span').textContent = '⚠️ Firebase not configured. Paste your config in app.js to enable real-time sync.';
  banner.classList.remove('hidden');
}

// ============================================================
// USER SETUP
// ============================================================

async function initUser() {
  let userId = localStorage.getItem('tripplanner_userid');
  const userName = localStorage.getItem('tripplanner_username');
  const userAirport = localStorage.getItem('tripplanner_airport');

  if (!userId) {
    userId = generateUUID();
    localStorage.setItem('tripplanner_userid', userId);
  }

  if (userName && userAirport) {
    // Already set up — load from local storage while we verify with Firebase
    currentUser = { id: userId, name: userName, airport: userAirport, color: USER_COLORS[0] };
    closeSetupModal();
    updateCurrentUserUI();

    // Load/create user in Firebase
    if (db) await loadOrCreateUser(userId, userName, userAirport);
  } else {
    // First visit — show setup modal
    document.getElementById('modal-setup').classList.add('active');
  }
}

async function loadOrCreateUser(userId, name, airport) {
  try {
    const userRef = db.collection('users').doc(userId);
    const doc = await userRef.get();

    if (doc.exists) {
      const data = doc.data();
      currentUser = { id: userId, ...data };
    } else {
      // Count existing users to assign color
      const usersSnap = await db.collection('users').get();
      const colorIndex = usersSnap.size % USER_COLORS.length;
      const color = USER_COLORS[colorIndex];

      const userData = {
        name,
        airport,
        color,
        joinedAt: firebase.firestore.FieldValue.serverTimestamp()
      };

      await userRef.set(userData);
      currentUser = { id: userId, ...userData, color };
    }

    updateCurrentUserUI();
  } catch (err) {
    console.error('Error loading/creating user:', err);
  }
}

function closeSetupModal() {
  document.getElementById('modal-setup').classList.remove('active');
  document.getElementById('modal-setup').classList.add('hidden');
}

function updateCurrentUserUI() {
  if (!currentUser) return;
  const pill = document.getElementById('current-user-pill');
  const dot = document.getElementById('current-user-dot');
  const name = document.getElementById('current-user-name');
  const airport = document.getElementById('current-user-airport');

  pill.classList.remove('hidden');
  dot.style.backgroundColor = currentUser.color || USER_COLORS[0];
  name.textContent = currentUser.name;
  airport.textContent = currentUser.airport;
}

// ============================================================
// SETUP FORM — Airport search
// ============================================================

function initAirportSearch() {
  const searchInput = document.getElementById('setup-airport-search');
  const dropdown = document.getElementById('airport-dropdown');
  const hiddenInput = document.getElementById('setup-airport-code');
  const selectedDisplay = document.getElementById('setup-airport-selected');

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) {
      dropdown.classList.add('hidden');
      return;
    }
    const matches = AIRPORTS.filter(a =>
      a.code.toLowerCase().includes(query) || a.name.toLowerCase().includes(query)
    ).slice(0, 10);

    if (matches.length === 0) {
      dropdown.classList.add('hidden');
      return;
    }

    dropdown.innerHTML = matches.map(a => `
      <div class="airport-option" data-code="${a.code}" data-name="${sanitizeHTML(a.name)}">
        <span class="airport-option-code">${a.code}</span>
        <span>${sanitizeHTML(a.name)}</span>
      </div>
    `).join('');
    dropdown.classList.remove('hidden');

    dropdown.querySelectorAll('.airport-option').forEach(el => {
      el.addEventListener('click', () => {
        const code = el.dataset.code;
        const name = el.dataset.name;
        hiddenInput.value = code;
        searchInput.value = '';
        dropdown.classList.add('hidden');
        selectedDisplay.textContent = `✓  ${name}`;
        selectedDisplay.classList.remove('hidden');
      });
    });
  });

  // Close dropdown on outside click
  document.addEventListener('click', e => {
    if (!e.target.closest('.airport-search-wrap')) {
      dropdown.classList.add('hidden');
    }
  });
}

// ============================================================
// SETUP FORM SUBMISSION
// ============================================================

document.getElementById('setup-form').addEventListener('submit', async e => {
  e.preventDefault();
  const name = document.getElementById('setup-name').value.trim();
  const airportCode = document.getElementById('setup-airport-code').value;

  if (!name) { alert('Please enter your name.'); return; }
  if (!airportCode) { alert('Please select your home airport.'); return; }

  localStorage.setItem('tripplanner_username', name);
  localStorage.setItem('tripplanner_airport', airportCode);

  closeSetupModal();

  const userId = localStorage.getItem('tripplanner_userid');
  if (db) {
    await loadOrCreateUser(userId, name, airportCode);
  } else {
    currentUser = { id: userId, name, airport: airportCode, color: USER_COLORS[0] };
    updateCurrentUserUI();
  }

  startRealtimeListeners();
});

// ============================================================
// FIRESTORE REAL-TIME LISTENERS
// ============================================================

function startRealtimeListeners() {
  if (!db) return;

  // Listen to users
  unsubUsers = db.collection('users').onSnapshot(snap => {
    snap.forEach(doc => {
      allUsers[doc.id] = { id: doc.id, ...doc.data() };
      // Update current user's color if needed
      if (doc.id === currentUser?.id && doc.data().color) {
        currentUser.color = doc.data().color;
        updateCurrentUserUI();
      }
    });
    renderCousinsBar();
  }, err => console.error('Users listener error:', err));

  // Listen to destinations
  unsubDestinations = db.collection('destinations').onSnapshot(snap => {
    snap.docChanges().forEach(change => {
      if (change.type === 'added' || change.type === 'modified') {
        activeDestinations[change.doc.id] = { id: change.doc.id, ...change.doc.data() };
      } else if (change.type === 'removed') {
        delete activeDestinations[change.doc.id];
      }
    });
    renderBoard();
  }, err => console.error('Destinations listener error:', err));

  // Listen to votes
  unsubVotes = db.collection('votes').onSnapshot(snap => {
    snap.docChanges().forEach(change => {
      if (change.type === 'added' || change.type === 'modified') {
        allVotes[change.doc.id] = { id: change.doc.id, ...change.doc.data() };
      } else if (change.type === 'removed') {
        delete allVotes[change.doc.id];
      }
    });
    // Re-render only vote sections to avoid full DOM rebuild
    Object.keys(activeDestinations).forEach(destId => renderVoteSection(destId));
  }, err => console.error('Votes listener error:', err));

  // Listen to comments
  unsubComments = db.collection('comments').onSnapshot(snap => {
    snap.docChanges().forEach(change => {
      if (change.type === 'added' || change.type === 'modified') {
        allComments[change.doc.id] = { id: change.doc.id, ...change.doc.data() };
      } else if (change.type === 'removed') {
        delete allComments[change.doc.id];
      }
    });
    // Re-render comment sections
    Object.keys(activeDestinations).forEach(destId => renderCommentSection(destId));
    // Update detail modal if open
    const detailModal = document.getElementById('modal-detail');
    if (!detailModal.classList.contains('hidden')) {
      const destId = detailModal.dataset.destId;
      if (destId) renderDetailComments(destId);
    }
  }, err => console.error('Comments listener error:', err));

  // Listen to deals
  unsubDeals = db.collection('deals').onSnapshot(snap => {
    snap.docChanges().forEach(change => {
      if (change.type === 'added' || change.type === 'modified') {
        allDeals[change.doc.id] = { id: change.doc.id, ...change.doc.data() };
      } else if (change.type === 'removed') {
        delete allDeals[change.doc.id];
      }
    });
    Object.keys(activeDestinations).forEach(destId => renderDealsSection(destId));
  }, err => console.error('Deals listener error:', err));

  // Listen to date suggestions
  unsubDateSuggestions = db.collection('dateSuggestions').onSnapshot(snap => {
    snap.docChanges().forEach(change => {
      if (change.type === 'added' || change.type === 'modified') {
        allDateSuggestions[change.doc.id] = { id: change.doc.id, ...change.doc.data() };
      } else if (change.type === 'removed') {
        delete allDateSuggestions[change.doc.id];
      }
    });
    renderDateSuggestionsPanel();
    // Refresh accommodation buttons when dates change
    Object.keys(activeDestinations).forEach(destId => refreshAccommodationLinks(destId));
  }, err => console.error('Date suggestions listener error:', err));
}

// ============================================================
// COUSINS BAR
// ============================================================

function renderCousinsBar() {
  const list = document.getElementById('cousins-list');
  const users = Object.values(allUsers);

  if (users.length === 0) {
    list.innerHTML = '<span class="cousins-empty">Waiting for planners to join...</span>';
    return;
  }

  list.innerHTML = users.map(u => `
    <div class="cousin-chip">
      <span class="user-dot" style="background:${u.color || USER_COLORS[0]}"></span>
      <span>${sanitizeHTML(u.name)}</span>
      <span class="chip-airport">${sanitizeHTML(u.airport)}</span>
    </div>
  `).join('');
}

// ============================================================
// BOARD RENDERING
// ============================================================

function renderBoard() {
  const grid = document.getElementById('destinations-grid');
  const empty = document.getElementById('empty-state');
  const dests = Object.values(activeDestinations);

  // Apply filter
  const filtered = activeFilter === 'all'
    ? dests
    : dests.filter(d => d.activities && d.activities.includes(activeFilter));

  if (dests.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');

  // Preserve open comment sections
  const prevOpen = new Set(openCommentSections);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:60px 24px;color:var(--text-muted);">
        <div style="font-size:2.5rem;margin-bottom:12px;">🔍</div>
        <div style="font-size:1rem;font-weight:600;">No destinations match this filter yet.</div>
        <div style="font-size:.85rem;margin-top:6px;">Try adding more destinations or choose a different filter.</div>
      </div>
    `;
    return;
  }

  // Sort: most recently added first
  filtered.sort((a, b) => {
    const ta = a.addedAt?.toMillis?.() || 0;
    const tb = b.addedAt?.toMillis?.() || 0;
    return tb - ta;
  });

  grid.innerHTML = filtered.map(dest => buildCardHTML(dest)).join('');

  // Bind events for each card
  filtered.forEach(dest => {
    bindCardEvents(dest.id);
    renderVoteSection(dest.id);
    renderCommentSection(dest.id);

    // Re-expand comments that were open
    if (prevOpen.has(dest.id)) {
      const body = document.getElementById(`comments-body-${dest.id}`);
      const chevron = document.getElementById(`comments-chevron-${dest.id}`);
      if (body) body.classList.add('open');
      if (chevron) chevron.classList.add('open');
    }
  });
}

function buildCardHTML(dest) {
  const activityTags = (dest.activities || []).map(a =>
    `<span class="activity-tag tag-${a}">${getActivityEmoji(a)} ${getActivityLabel(a)}</span>`
  ).join('');

  const hotelMin = dest.hotelRange?.budget ?? '?';
  const hotelMax = dest.hotelRange?.luxury ?? '?';
  const dailyMin = dest.dailyBudget?.budget ?? '?';
  const dailyMax = dest.dailyBudget?.luxury ?? '?';

  const fromAirport = currentUser?.airport || 'LAX';
  const flightURL = buildFlightURL(fromAirport, dest.airportCode);

  const { bookingURL, airbnbURL, hostelworldURL } = buildAccommodationURLs(dest.name);

  const seasonal = getSeasonalStatus(dest);
  const seasonalHTML = seasonal
    ? `<div class="seasonal-banner ${seasonal.status}" id="seasonal-banner-${dest.id}">${seasonal.label}</div>`
    : `<div id="seasonal-banner-${dest.id}"></div>`;

  const imgURL = DESTINATION_IMAGES[dest.id] || '';

  return `
    <div class="dest-card" id="card-${dest.id}">

      <!-- Hero image with overlay -->
      <div class="card-hero" style="background:${dest.gradient || 'linear-gradient(135deg,#667eea,#764ba2)'}" onclick="openDetailModal('${dest.id}')">
        ${imgURL ? `<img src="${imgURL}" class="card-hero-img" alt="${sanitizeHTML(dest.name)}" onerror="this.remove()">` : ''}
        <div class="card-hero-overlay">
          <div class="card-flag-row">
            <span class="card-flag">${dest.flag || '🌍'}</span>
            <span class="card-vibe-badge">${sanitizeHTML(dest.vibe || '')}</span>
          </div>
          <div class="card-name">${sanitizeHTML(dest.name)}</div>
          <div class="card-country">${sanitizeHTML(dest.country)}</div>
        </div>
      </div>

      <!-- Description + tags -->
      <div class="card-header" onclick="openDetailModal('${dest.id}')">
        <div class="card-description">${sanitizeHTML(dest.description || '')}</div>
        <div class="card-tags">${activityTags}</div>
      </div>

      <!-- Budget + Flights + Accommodation -->
      <div class="card-body">
        <div class="card-divider"></div>
        <div class="budget-section">
          <h4>💰 Budget Estimates</h4>
          <div class="budget-grid">
            <div class="budget-item">
              <div class="budget-item-label">Hotel / night</div>
              <div class="budget-item-range">$${hotelMin}–$${hotelMax}</div>
            </div>
            <div class="budget-item">
              <div class="budget-item-label">Daily / person</div>
              <div class="budget-item-range">$${dailyMin}–$${dailyMax}</div>
            </div>
          </div>
          ${seasonalHTML}
          <a
            href="${flightURL}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-flights"
            onclick="event.stopPropagation()"
          >
            🔍 Search Flights from ${fromAirport} →
          </a>
          <div class="accommodation-btns" id="accom-btns-${dest.id}">
            <a href="${bookingURL}" target="_blank" rel="noopener noreferrer" class="btn-accom btn-accom-booking" onclick="event.stopPropagation()" title="Search on Booking.com">🏨 Booking</a>
            <a href="${airbnbURL}" target="_blank" rel="noopener noreferrer" class="btn-accom btn-accom-airbnb" onclick="event.stopPropagation()" title="Search on Airbnb">🏡 Airbnb</a>
            <a href="${hostelworldURL}" target="_blank" rel="noopener noreferrer" class="btn-accom btn-accom-hostel" onclick="event.stopPropagation()" title="Search on Hostelworld">🛏️ Hostel</a>
          </div>
        </div>
      </div>

      <!-- Votes -->
      <div class="votes-section">
        <div class="card-divider"></div>
        <div class="votes-label">Votes</div>
        <div class="votes-row" id="votes-row-${dest.id}">
          <!-- populated by renderVoteSection -->
        </div>
      </div>

      <!-- Deals -->
      <div class="deals-section">
        <div class="deals-toggle" onclick="toggleDeals('${dest.id}')">
          <span class="deals-toggle-label">
            💰 Deals
            <span class="deals-count-badge" id="deals-count-${dest.id}">0</span>
          </span>
          <span class="deals-chevron" id="deals-chevron-${dest.id}">▼</span>
        </div>
        <div class="deals-body" id="deals-body-${dest.id}">
          <div class="deals-list" id="deals-list-${dest.id}"></div>
          <button class="btn-add-deal" onclick="openAddDealModal('${dest.id}')">＋ Add Deal</button>
        </div>
      </div>

      <!-- Comments -->
      <div class="comments-section">
        <div class="comments-toggle" onclick="toggleComments('${dest.id}')">
          <span class="comments-toggle-label">
            💬 Notes
            <span class="comments-count-badge" id="comment-count-${dest.id}">0</span>
          </span>
          <span class="comments-chevron" id="comments-chevron-${dest.id}">▼</span>
        </div>
        <div class="comments-body" id="comments-body-${dest.id}">
          <div class="comment-list" id="comment-list-${dest.id}"></div>
          <div class="comment-form">
            <input
              class="comment-input"
              id="comment-input-${dest.id}"
              placeholder="Add a note..."
              maxlength="500"
              onkeydown="if(event.key==='Enter')submitComment('${dest.id}')"
            />
            <button class="comment-submit" onclick="submitComment('${dest.id}')">Post</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function getBadgeColor(gradient) {
  // Extract first color from gradient for vibe badge
  if (!gradient) return '#667eea';
  const match = gradient.match(/#[0-9a-fA-F]{6}/);
  return match ? match[0] : '#667eea';
}

function bindCardEvents(destId) {
  // Nothing extra needed — onclick attributes handle events
}

// ============================================================
// VOTE RENDERING & SUBMISSION
// ============================================================

function renderVoteSection(destId) {
  const container = document.getElementById(`votes-row-${destId}`);
  if (!container) return;

  const users = Object.values(allUsers);
  if (users.length === 0) {
    container.innerHTML = '<span style="font-size:.8rem;color:var(--text-muted);font-style:italic;">No planners yet</span>';
    return;
  }

  const voteOptions = [
    { key: 'yes',   emoji: '✅', label: 'Yes',   cls: 'vote-yes'   },
    { key: 'maybe', emoji: '🤔', label: 'Maybe', cls: 'vote-maybe' },
    { key: 'no',    emoji: '❌', label: 'No',    cls: 'vote-no'    }
  ];

  // Render one vote button cluster per user
  container.innerHTML = users.map(u => {
    const voteKey = `${destId}_${u.id}`;
    const existingVote = allVotes[voteKey];
    const currentVoteValue = existingVote?.vote;
    const isMe = u.id === currentUser?.id;

    if (isMe) {
      // Show vote picker for current user
      return voteOptions.map(opt => `
        <button
          class="vote-btn ${opt.cls} ${currentVoteValue === opt.key ? 'is-mine' : ''}"
          title="${opt.label}"
          onclick="castVote('${destId}', '${opt.key}')"
          style="${currentVoteValue === opt.key ? '' : 'opacity:.65'}"
        >
          <span class="vote-emoji">${opt.emoji}</span>
          <span class="vote-name">${currentVoteValue === opt.key ? sanitizeHTML(u.name) : opt.label}</span>
        </button>
      `).join('');
    } else {
      // Show this user's current vote (read-only)
      if (currentVoteValue) {
        const opt = voteOptions.find(o => o.key === currentVoteValue);
        return `
          <div class="vote-btn ${opt?.cls || ''}" style="cursor:default;" title="${sanitizeHTML(u.name)}'s vote">
            <span class="vote-emoji">${opt?.emoji || '—'}</span>
            <span class="vote-name">${sanitizeHTML(u.name)}</span>
          </div>
        `;
      } else {
        return `
          <div class="vote-placeholder" title="${sanitizeHTML(u.name)} hasn't voted yet">
            <span class="vote-emoji">—</span>
            <span class="vote-name">${sanitizeHTML(u.name)}</span>
          </div>
        `;
      }
    }
  }).join('');
}

async function castVote(destId, vote) {
  if (!currentUser) return;
  const voteDocId = `${destId}_${currentUser.id}`;

  // Optimistic update
  allVotes[voteDocId] = {
    id: voteDocId,
    vote,
    userId: currentUser.id,
    destId,
    updatedAt: new Date()
  };
  renderVoteSection(destId);

  if (!db) return;
  try {
    await db.collection('votes').doc(voteDocId).set({
      vote,
      userId: currentUser.id,
      destId,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (err) {
    console.error('Error casting vote:', err);
  }
}

// ============================================================
// COMMENT RENDERING & SUBMISSION
// ============================================================

function toggleComments(destId) {
  const body = document.getElementById(`comments-body-${destId}`);
  const chevron = document.getElementById(`comments-chevron-${destId}`);
  const isOpen = body.classList.contains('open');

  if (isOpen) {
    body.classList.remove('open');
    chevron.classList.remove('open');
    openCommentSections.delete(destId);
  } else {
    body.classList.add('open');
    chevron.classList.add('open');
    openCommentSections.add(destId);
  }
}

function renderCommentSection(destId) {
  const list = document.getElementById(`comment-list-${destId}`);
  const countBadge = document.getElementById(`comment-count-${destId}`);
  if (!list) return;

  const destComments = Object.values(allComments)
    .filter(c => c.destId === destId)
    .sort((a, b) => {
      const ta = a.createdAt?.toMillis?.() || 0;
      const tb = b.createdAt?.toMillis?.() || 0;
      return ta - tb;
    });

  if (countBadge) countBadge.textContent = destComments.length;

  list.innerHTML = destComments.map(c => buildCommentHTML(c)).join('');
  // Scroll to bottom
  list.scrollTop = list.scrollHeight;
}

function buildCommentHTML(comment) {
  const user = allUsers[comment.userId];
  const color = user?.color || USER_COLORS[0];
  return `
    <div class="comment-item">
      <span class="comment-dot" style="background:${color}"></span>
      <div>
        <div class="comment-meta">
          <span class="comment-author">${sanitizeHTML(comment.userName || 'Unknown')}</span>
          <span class="comment-time">${timeAgo(comment.createdAt)}</span>
        </div>
        <div class="comment-text">${sanitizeHTML(comment.text)}</div>
      </div>
    </div>
  `;
}

async function submitComment(destId) {
  if (!currentUser) return;
  const input = document.getElementById(`comment-input-${destId}`);
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  input.value = '';

  const commentId = generateUUID();
  const commentData = {
    destId,
    userId: currentUser.id,
    userName: currentUser.name,
    text,
    createdAt: new Date()
  };

  // Optimistic update
  allComments[commentId] = { id: commentId, ...commentData };
  renderCommentSection(destId);

  if (!db) return;
  try {
    await db.collection('comments').doc(commentId).set({
      ...commentData,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (err) {
    console.error('Error posting comment:', err);
  }
}

// ============================================================
// FILTER BAR
// ============================================================

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderBoard();
  });
});

// ============================================================
// ADD DESTINATION MODAL
// ============================================================

function openAddModal() {
  const modal = document.getElementById('modal-add');
  modal.classList.remove('hidden');
  renderDestinationSearch('');
  document.getElementById('dest-search-input').focus();
}

function closeAddModal() {
  document.getElementById('modal-add').classList.add('hidden');
  document.getElementById('dest-search-input').value = '';
}

document.getElementById('btn-add-destination').addEventListener('click', openAddModal);

document.getElementById('dest-search-input').addEventListener('input', e => {
  renderDestinationSearch(e.target.value);
});

// Close modal on backdrop click
document.getElementById('modal-add').addEventListener('click', e => {
  if (e.target === document.getElementById('modal-add')) closeAddModal();
});

function renderDestinationSearch(query) {
  const results = document.getElementById('dest-search-results');
  const q = query.toLowerCase().trim();

  const filtered = DESTINATIONS.filter(d =>
    !q ||
    d.name.toLowerCase().includes(q) ||
    d.country.toLowerCase().includes(q) ||
    d.vibe?.toLowerCase().includes(q) ||
    d.activities?.some(a => a.toLowerCase().includes(q))
  );

  const addedIds = new Set(Object.keys(activeDestinations));

  results.innerHTML = filtered.map(dest => {
    const alreadyAdded = addedIds.has(dest.id);
    const tagHTML = (dest.activities || []).map(a =>
      `<span class="activity-tag tag-${a}">${getActivityEmoji(a)} ${getActivityLabel(a)}</span>`
    ).join('');

    return `
      <div
        class="dest-result-card ${alreadyAdded ? 'already-added' : ''}"
        onclick="${alreadyAdded ? '' : `addDestination('${dest.id}')`}"
        title="${alreadyAdded ? 'Already on the board' : `Add ${dest.name}`}"
      >
        <div class="dest-result-flag">${dest.flag}</div>
        <div class="dest-result-info">
          <div class="dest-result-name">${sanitizeHTML(dest.name)}</div>
          <div class="dest-result-country">${sanitizeHTML(dest.country)}</div>
          <div class="dest-result-tags">${tagHTML}</div>
        </div>
        <div class="dest-result-add">${alreadyAdded ? 'Added ✓' : '+ Add'}</div>
      </div>
    `;
  }).join('');

  if (filtered.length === 0) {
    results.innerHTML = `<div style="text-align:center;padding:40px;color:var(--text-muted);">No destinations match your search</div>`;
  }
}

async function addDestination(destId) {
  if (!currentUser) {
    alert('Please set up your profile first.');
    return;
  }

  const dest = DESTINATIONS.find(d => d.id === destId);
  if (!dest) return;

  if (activeDestinations[destId]) {
    alert(`${dest.name} is already on the board!`);
    return;
  }

  // Optimistic update
  activeDestinations[destId] = {
    ...dest,
    addedBy: currentUser.id,
    addedAt: new Date()
  };
  renderBoard();
  closeAddModal();

  if (!db) return;
  try {
    await db.collection('destinations').doc(destId).set({
      ...dest,
      addedBy: currentUser.id,
      addedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (err) {
    console.error('Error adding destination:', err);
    // Rollback optimistic update
    delete activeDestinations[destId];
    renderBoard();
  }
}

// ============================================================
// DESTINATION DETAIL MODAL
// ============================================================

function openDetailModal(destId) {
  const dest = activeDestinations[destId] || DESTINATIONS.find(d => d.id === destId);
  if (!dest) return;

  const modal = document.getElementById('modal-detail');
  modal.dataset.destId = destId;
  modal.classList.remove('hidden');

  const content = document.getElementById('detail-content');
  content.innerHTML = buildDetailHTML(dest);

  // Bind close and backdrop
  document.getElementById('detail-close-btn').onclick = closeDetailModal;

  renderDetailComments(destId);

  // Detail comment form
  const detailInput = document.getElementById('detail-comment-input');
  if (detailInput) {
    detailInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') submitDetailComment(destId);
    });
  }
  const detailSubmit = document.getElementById('detail-comment-submit');
  if (detailSubmit) {
    detailSubmit.addEventListener('click', () => submitDetailComment(destId));
  }
}

function closeDetailModal() {
  document.getElementById('modal-detail').classList.add('hidden');
  document.getElementById('modal-detail').dataset.destId = '';
}

document.getElementById('modal-detail').addEventListener('click', e => {
  if (e.target === document.getElementById('modal-detail')) closeDetailModal();
});

function buildDetailHTML(dest) {
  const thingsHTML = (dest.thingsToDo || []).map(t =>
    `<div class="detail-list-item">${sanitizeHTML(t)}</div>`
  ).join('');

  const foodHTML = (dest.foodMustTry || []).map(f =>
    `<div class="detail-list-item">${sanitizeHTML(f)}</div>`
  ).join('');

  const tipsHTML = (dest.tips || []).map(t =>
    `<div class="detail-list-item">${sanitizeHTML(t)}</div>`
  ).join('');

  const activityTags = (dest.activities || []).map(a =>
    `<span class="activity-tag tag-${a}">${getActivityEmoji(a)} ${getActivityLabel(a)}</span>`
  ).join('');

  const fromAirport = currentUser?.airport || 'LAX';
  const flightURL = buildFlightURL(fromAirport, dest.airportCode);
  const detailImgURL = DESTINATION_IMAGES[dest.id] || '';

  // Weather for selected dates
  const agreedDates = getAgreedDates();
  const weatherData = WEATHER_DATA[dest.id];
  let weatherHTML = '';
  if (agreedDates && weatherData) {
    const seasonal = getSeasonalStatus(dest);
    const season = seasonal?.status || 'shoulder';
    const weatherStr = weatherData[season] || '';
    if (weatherStr) {
      weatherHTML = `
        <div class="detail-section">
          <h3>🌡️ Weather During Your Dates</h3>
          <div class="seasonal-banner ${season}" style="border-radius:var(--radius-sm);padding:10px 14px;">
            ${seasonal?.label || ''}
          </div>
          <div class="weather-detail">${sanitizeHTML(weatherStr)}</div>
        </div>`;
    }
  }

  // Research links
  const enc = encodeURIComponent(dest.name);
  const researchLinks = [
    { label: '🏖️ Best Beaches',   q: `best beaches in ${dest.name}` },
    { label: '🎉 Nightlife',      q: `best nightlife bars clubs in ${dest.name}` },
    { label: '🍜 Best Food',      q: `best restaurants food in ${dest.name}` },
    { label: '🤿 Water Sports',   q: `water sports activities in ${dest.name}` },
    { label: '🏛️ Culture & Tours', q: `cultural tours things to do in ${dest.name}` },
    { label: '📸 TripAdvisor',    q: `${dest.name} site:tripadvisor.com` },
  ].map(l => `<a href="https://www.google.com/search?q=${encodeURIComponent(l.q)}" target="_blank" rel="noopener noreferrer" class="research-link">${l.label}</a>`).join('');

  return `
    <div class="detail-hero" style="background:${dest.gradient || 'linear-gradient(135deg,#667eea,#764ba2)'}">
      ${detailImgURL ? `<img src="${detailImgURL}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55;" alt="${sanitizeHTML(dest.name)}" onerror="this.remove()">` : ''}
      <span class="detail-hero-flag" style="position:relative;z-index:1">${dest.flag || '🌍'}</span>
      <div class="detail-hero-text" style="position:relative;z-index:1">
        <div class="detail-hero-name">${sanitizeHTML(dest.name)}</div>
        <div class="detail-hero-country">${sanitizeHTML(dest.country)}</div>
      </div>
    </div>

    <div class="detail-body">

      <!-- Description -->
      <p style="color:var(--text-secondary);font-size:.92rem;line-height:1.6;">${sanitizeHTML(dest.description || '')}</p>

      <!-- Activity tags -->
      <div class="detail-tags">${activityTags}</div>

      <!-- Research Links -->
      <div class="detail-section">
        <h3>🔗 Research Links</h3>
        <div class="research-links">${researchLinks}</div>
      </div>

      ${weatherHTML}

      <!-- Meta grid -->
      <div class="detail-meta-grid">
        <div class="detail-meta-item">
          <div class="detail-meta-key">🌤️ Climate</div>
          <div class="detail-meta-val">${sanitizeHTML(dest.climate || '—')}</div>
        </div>
        <div class="detail-meta-item">
          <div class="detail-meta-key">💬 Language</div>
          <div class="detail-meta-val">${sanitizeHTML(dest.language || '—')}</div>
        </div>
        <div class="detail-meta-item">
          <div class="detail-meta-key">💵 Currency</div>
          <div class="detail-meta-val">${sanitizeHTML(dest.currency || '—')}</div>
        </div>
        <div class="detail-meta-item">
          <div class="detail-meta-key">📅 Best Time</div>
          <div class="detail-meta-val">${sanitizeHTML(dest.bestTime || '—')}</div>
        </div>
        <div class="detail-meta-item">
          <div class="detail-meta-key">🏨 Hotel / Night</div>
          <div class="detail-meta-val">$${dest.hotelRange?.budget ?? '?'} – $${dest.hotelRange?.luxury ?? '?'}</div>
        </div>
        <div class="detail-meta-item">
          <div class="detail-meta-key">📊 Daily / Person</div>
          <div class="detail-meta-val">$${dest.dailyBudget?.budget ?? '?'} – $${dest.dailyBudget?.luxury ?? '?'}</div>
        </div>
      </div>

      <!-- Flight search button -->
      <a href="${flightURL}" target="_blank" rel="noopener noreferrer" class="btn-flights" style="text-decoration:none;">
        🔍 Search Flights from ${fromAirport} to ${dest.airportCode} →
      </a>

      <!-- Things to Do -->
      <div class="detail-section">
        <h3>🗺️ Things to Do</h3>
        <div class="detail-list">${thingsHTML}</div>
      </div>

      <!-- Food Must-Try -->
      <div class="detail-section">
        <h3>🍽️ Food Must-Try</h3>
        <div class="detail-list">${foodHTML}</div>
      </div>

      <!-- Tips -->
      <div class="detail-section">
        <h3>💡 Tips</h3>
        <div class="detail-list">${tipsHTML}</div>
      </div>

      <!-- Comments -->
      <div class="detail-comments">
        <h3>💬 Notes & Comments</h3>
        <div class="detail-comment-list" id="detail-comment-list-${dest.id}"></div>
        <div class="detail-comment-form">
          <input
            type="text"
            id="detail-comment-input"
            placeholder="Add a note or comment..."
            maxlength="500"
          />
          <button class="comment-submit" id="detail-comment-submit">Post</button>
        </div>
      </div>

    </div>
  `;
}

function renderDetailComments(destId) {
  const list = document.getElementById(`detail-comment-list-${destId}`);
  if (!list) return;

  const destComments = Object.values(allComments)
    .filter(c => c.destId === destId)
    .sort((a, b) => {
      const ta = a.createdAt?.toMillis?.() || 0;
      const tb = b.createdAt?.toMillis?.() || 0;
      return ta - tb;
    });

  list.innerHTML = destComments.length
    ? destComments.map(c => buildCommentHTML(c)).join('')
    : '<div style="color:var(--text-muted);font-size:.85rem;font-style:italic;padding:8px 0;">No notes yet — be the first!</div>';

  list.scrollTop = list.scrollHeight;
}

async function submitDetailComment(destId) {
  if (!currentUser) return;
  const input = document.getElementById('detail-comment-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  input.value = '';

  const commentId = generateUUID();
  const commentData = {
    destId,
    userId: currentUser.id,
    userName: currentUser.name,
    text,
    createdAt: new Date()
  };

  allComments[commentId] = { id: commentId, ...commentData };
  renderDetailComments(destId);
  renderCommentSection(destId); // Update card count too

  if (!db) return;
  try {
    await db.collection('comments').doc(commentId).set({
      ...commentData,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (err) {
    console.error('Error posting comment:', err);
  }
}

// ============================================================
// DATE SUGGESTIONS
// ============================================================

function openSuggestDatesModal() {
  document.getElementById('modal-suggest-dates').classList.remove('hidden');
}

function closeSuggestDatesModal() {
  document.getElementById('modal-suggest-dates').classList.add('hidden');
  document.getElementById('suggest-start-date').value = '';
  document.getElementById('suggest-end-date').value = '';
  document.getElementById('suggest-note').value = '';
}

document.getElementById('modal-suggest-dates').addEventListener('click', e => {
  if (e.target === document.getElementById('modal-suggest-dates')) closeSuggestDatesModal();
});

async function submitDateSuggestion() {
  if (!currentUser) { alert('Please set up your profile first.'); return; }
  const start = document.getElementById('suggest-start-date').value;
  const end   = document.getElementById('suggest-end-date').value;
  const note  = document.getElementById('suggest-note').value.trim();

  if (!start || !end) { alert('Please select both a start and end date.'); return; }
  if (end < start)    { alert('End date must be after start date.'); return; }

  const id = generateUUID();
  const data = {
    userId: currentUser.id,
    userName: currentUser.name,
    userColor: currentUser.color,
    startDate: start,
    endDate: end,
    note,
    votes: {},
    createdAt: new Date()
  };

  allDateSuggestions[id] = { id, ...data };
  renderDateSuggestionsPanel();
  closeSuggestDatesModal();

  if (!db) return;
  try {
    await db.collection('dateSuggestions').doc(id).set({
      ...data,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (err) {
    console.error('Error saving date suggestion:', err);
  }
}

async function voteDateSuggestion(suggId, vote) {
  if (!currentUser) return;
  const sugg = allDateSuggestions[suggId];
  if (!sugg) return;

  sugg.votes = sugg.votes || {};
  if (sugg.votes[currentUser.id] === vote) {
    delete sugg.votes[currentUser.id]; // toggle off
  } else {
    sugg.votes[currentUser.id] = vote;
  }
  renderDateSuggestionsPanel();
  Object.keys(activeDestinations).forEach(destId => refreshAccommodationLinks(destId));

  if (!db) return;
  try {
    const update = sugg.votes[currentUser.id]
      ? { [`votes.${currentUser.id}`]: sugg.votes[currentUser.id] }
      : { [`votes.${currentUser.id}`]: firebase.firestore.FieldValue.delete() };
    await db.collection('dateSuggestions').doc(suggId).update(update);
  } catch (err) {
    console.error('Error voting on date suggestion:', err);
  }
}

function renderDateSuggestionsPanel() {
  const list = document.getElementById('date-suggestions-list');
  if (!list) return;

  const suggestions = Object.values(allDateSuggestions).sort((a, b) => {
    const ta = a.createdAt?.toMillis?.() || new Date(a.createdAt).getTime() || 0;
    const tb = b.createdAt?.toMillis?.() || new Date(b.createdAt).getTime() || 0;
    return ta - tb;
  });

  if (!suggestions.length) {
    list.innerHTML = '<span class="date-suggestions-empty">No dates suggested yet — be the first!</span>';
    return;
  }

  const voteEmojis = { yes: '✅', maybe: '🤔', no: '❌' };

  list.innerHTML = suggestions.map(s => {
    const myVote = s.votes?.[currentUser?.id];
    const yesCount   = Object.values(s.votes || {}).filter(v => v === 'yes').length;
    const maybeCount = Object.values(s.votes || {}).filter(v => v === 'maybe').length;
    const startFmt = new Date(s.startDate + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const endFmt   = new Date(s.endDate   + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const tally = [yesCount > 0 ? `✅ ${yesCount}` : '', maybeCount > 0 ? `🤔 ${maybeCount}` : ''].filter(Boolean).join(' ');

    return `
      <div class="date-pill">
        <span class="date-pill-dot" style="background:${s.userColor || USER_COLORS[0]}"></span>
        <span class="date-pill-name">${sanitizeHTML(s.userName)}</span>
        <span class="date-pill-range">${startFmt} – ${endFmt}${tally ? ' · ' + tally : ''}</span>
        ${s.note ? `<span class="date-pill-note">${sanitizeHTML(s.note)}</span>` : ''}
        <div class="date-pill-votes">
          ${['yes','maybe','no'].map(v => `
            <button
              class="date-vote-btn${myVote === v ? ' active-' + v : ''}"
              onclick="voteDateSuggestion('${s.id}', '${v}')"
            >${voteEmojis[v]}</button>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function refreshAccommodationLinks(destId) {
  const dest = activeDestinations[destId];
  if (!dest) return;
  const container = document.getElementById(`accom-btns-${destId}`);
  if (!container) return;

  const { bookingURL, airbnbURL, hostelworldURL } = buildAccommodationURLs(dest.name);
  const links = container.querySelectorAll('a');
  if (links[0]) links[0].href = bookingURL;
  if (links[1]) links[1].href = airbnbURL;
  if (links[2]) links[2].href = hostelworldURL;

  // Also refresh seasonal banner
  const banner = document.getElementById(`seasonal-banner-${destId}`);
  if (banner) {
    const seasonal = getSeasonalStatus(dest);
    if (seasonal) {
      banner.textContent = seasonal.label;
      banner.className = `seasonal-banner ${seasonal.status}`;
    } else {
      banner.textContent = '';
      banner.className = '';
    }
  }
}

// ============================================================
// DEALS
// ============================================================

function toggleDeals(destId) {
  const body    = document.getElementById(`deals-body-${destId}`);
  const chevron = document.getElementById(`deals-chevron-${destId}`);
  if (!body) return;
  const isOpen = body.classList.contains('open');
  if (isOpen) {
    body.classList.remove('open');
    chevron?.classList.remove('open');
    openDealSections.delete(destId);
  } else {
    body.classList.add('open');
    chevron?.classList.add('open');
    openDealSections.add(destId);
    renderDealsSection(destId);
  }
}

function openAddDealModal(destId) {
  activeDealDestId = destId;
  document.getElementById('modal-add-deal').classList.remove('hidden');
}

function closeAddDealModal() {
  document.getElementById('modal-add-deal').classList.add('hidden');
  document.getElementById('deal-type').value  = 'flight';
  document.getElementById('deal-title').value = '';
  document.getElementById('deal-price').value = '';
  document.getElementById('deal-link').value  = '';
  document.getElementById('deal-note').value  = '';
  activeDealDestId = null;
}

document.getElementById('modal-add-deal').addEventListener('click', e => {
  if (e.target === document.getElementById('modal-add-deal')) closeAddDealModal();
});

async function submitDeal() {
  if (!currentUser) { alert('Please set up your profile first.'); return; }
  if (!activeDealDestId) return;

  const type  = document.getElementById('deal-type').value;
  const title = document.getElementById('deal-title').value.trim();
  const price = document.getElementById('deal-price').value.trim();
  const link  = document.getElementById('deal-link').value.trim();
  const note  = document.getElementById('deal-note').value.trim();

  if (!title) { alert('Please enter a title for the deal.'); return; }

  const dealId = generateUUID();
  const data = {
    destId: activeDealDestId,
    type,
    title,
    price,
    link,
    note,
    addedBy: currentUser.id,
    addedByName: currentUser.name,
    addedByColor: currentUser.color,
    createdAt: new Date()
  };

  allDeals[dealId] = { id: dealId, ...data };
  renderDealsSection(activeDealDestId);

  // Ensure the deals section is open
  const body = document.getElementById(`deals-body-${activeDealDestId}`);
  const chevron = document.getElementById(`deals-chevron-${activeDealDestId}`);
  if (body && !body.classList.contains('open')) {
    body.classList.add('open');
    chevron?.classList.add('open');
    openDealSections.add(activeDealDestId);
  }

  closeAddDealModal();

  if (!db) return;
  try {
    await db.collection('deals').doc(dealId).set({
      ...data,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (err) {
    console.error('Error saving deal:', err);
  }
}

async function deleteDeal(dealId) {
  const deal = allDeals[dealId];
  if (!deal || deal.addedBy !== currentUser?.id) return;

  const destId = deal.destId;
  delete allDeals[dealId];
  renderDealsSection(destId);

  if (!db) return;
  try {
    await db.collection('deals').doc(dealId).delete();
  } catch (err) {
    console.error('Error deleting deal:', err);
  }
}

function renderDealsSection(destId) {
  const list        = document.getElementById(`deals-list-${destId}`);
  const countBadge  = document.getElementById(`deals-count-${destId}`);
  if (!list) return;

  const destDeals = Object.values(allDeals)
    .filter(d => d.destId === destId)
    .sort((a, b) => {
      const ta = a.createdAt?.toMillis?.() || new Date(a.createdAt).getTime() || 0;
      const tb = b.createdAt?.toMillis?.() || new Date(b.createdAt).getTime() || 0;
      return tb - ta;
    });

  if (countBadge) countBadge.textContent = destDeals.length;

  if (!destDeals.length) {
    list.innerHTML = '<div style="font-size:.8rem;color:var(--text-muted);font-style:italic;padding:6px 0;">No deals saved yet — add one!</div>';
    return;
  }

  list.innerHTML = destDeals.map(deal => {
    const emoji     = getDealTypeEmoji(deal.type);
    const isMe      = deal.addedBy === currentUser?.id;
    const userColor = deal.addedByColor || USER_COLORS[0];

    return `
      <div class="deal-card" data-type="${deal.type}">
        <div class="deal-card-top">
          <span class="deal-type-title">${emoji} ${sanitizeHTML(deal.title)}</span>
          ${deal.price ? `<span class="deal-price">${sanitizeHTML(deal.price)}</span>` : ''}
        </div>
        <div class="deal-meta">
          <span class="deal-meta-dot" style="background:${userColor}"></span>
          ${sanitizeHTML(deal.addedByName)} · ${timeAgo(deal.createdAt)}
        </div>
        ${deal.note ? `<div class="deal-note">${sanitizeHTML(deal.note)}</div>` : ''}
        <div class="deal-actions">
          ${deal.link ? `<a href="${deal.link}" target="_blank" rel="noopener noreferrer" class="btn-view-deal" onclick="event.stopPropagation()">View Deal →</a>` : ''}
          ${isMe ? `<button class="btn-delete-deal" onclick="deleteDeal('${deal.id}')" title="Delete">🗑️</button>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ============================================================
// KEYBOARD SHORTCUTS
// ============================================================

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!document.getElementById('modal-add').classList.contains('hidden')) closeAddModal();
    if (!document.getElementById('modal-detail').classList.contains('hidden')) closeDetailModal();
  }
});

// ============================================================
// APP BOOT SEQUENCE
// ============================================================

async function boot() {
  initAirportSearch();

  // Try to initialize Firebase — if config is placeholder, degrade gracefully
  const isConfigured = FIREBASE_CONFIG.apiKey !== 'PASTE_YOUR_API_KEY';
  if (isConfigured) {
    initFirebase();
  } else {
    showFirebaseError();
  }

  // Check if user is already set up
  const userName = localStorage.getItem('tripplanner_username');
  const userAirport = localStorage.getItem('tripplanner_airport');
  const userId = localStorage.getItem('tripplanner_userid') || generateUUID();
  localStorage.setItem('tripplanner_userid', userId);

  if (userName && userAirport) {
    // Returning user — skip setup modal
    currentUser = { id: userId, name: userName, airport: userAirport, color: USER_COLORS[0] };
    closeSetupModal();
    updateCurrentUserUI();

    if (isConfigured && db) {
      await loadOrCreateUser(userId, userName, userAirport);
      startRealtimeListeners();
    } else {
      // Offline / not configured — render empty board
      renderBoard();
      renderCousinsBar();
    }
  } else {
    // First visit — show setup modal (already visible via CSS)
    // Don't start listeners until setup is complete
    if (!isConfigured) {
      // Show the board area while they fill in details
      renderBoard();
    }
  }
}

// Start the app
boot();
