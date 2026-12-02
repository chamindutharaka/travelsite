import { Tour } from "@/lib/types";

const ALL_YEAR_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const SOUTH_WEST_MONTHS = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
const HIGHLAND_DRY_MONTHS = ["Jan", "Feb", "Mar", "Apr", "Jul", "Aug", "Sep"];
const ADAMS_PEAK_MONTHS = ["Dec", "Jan", "Feb", "Mar", "Apr", "May"];

export const dayAndShortBreakTours: Tour[] = [
  // 1. Yala National Park Private Safari
  {
    slug: "yala-national-park-day-safari",
    title: "Yala National Park Private Safari",
    seoTitle: "Yala National Park Private Safari (Half or Full Day)",
    tagline: "Spot wild leopards, elephants, crocodiles, and coastal birds in a private 4x4 jeep.",
    type: "day",
    priceUnit: "per_vehicle",
    category: "Wildlife",
    categories: ["Wildlife", "Nature"],
    tripStyles: ["Couples", "Family", "Friends", "Solo"],
    comfortLevel: "Comfortable",
    durationDays: 1,
    durationNights: 0,
    durationLabel: "Half or full day",
    isDayExperience: true,
    fromPriceUsd: null, // TODO(price): confirm per-vehicle safari + transfer rate
    heroImage: "/images/experiences/leopard-safari-yala.jpg",
    gallery: [
      "/images/experiences/leopard-safari-yala.jpg",
      "/images/destinations/yala.jpg",
      "/images/tours/wild-ceylon-safari.jpg",
    ],
    overview:
      "Explore Sri Lanka's most famous wildlife park in your own 4x4 jeep with a local tracker. Enter at sunrise or late afternoon when leopards, elephants, sloth bears, and waterbirds are most active. We follow strict wildlife-distance rules—no off-track chasing or crowding animals.",
    highlights: [
      "Private 4x4 open-top safari jeep with experienced local driver-tracker",
      "Choice of morning, afternoon, or full-day game drive",
      "Chance to spot Sri Lankan leopards, wild elephants, crocodiles, and deer",
      "Hotel pickup available from Tissamaharama, Yala, Galle, Mirissa, or Ella",
    ],
    routeSummary: ["Hotel Pickup", "Yala National Park", "Return Transfer"],
    bestSeasons: "February to July & November to January",
    seasonNote:
      "Yala Block 1 usually closes for annual drought maintenance for several weeks around September–October (TODO(verify) exact annual closure dates; nearby blocks or Udawalawe remain open).",
    bestMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Nov", "Dec"],
    suitableFor: ["Wildlife lovers", "Photographers", "Families", "Couples"],
    bestFor: "Wildlife lovers hoping to spot leopards and elephants",
    popularRank: 22,
    fitnessLevel: "Easy",
    included: [
      "Private 4x4 safari jeep with local driver-tracker",
      "Optional return car transfer from Galle, Mirissa, or Ella (priced by pickup town)",
      "Bottled water and breakfast box on early-morning drives",
    ],
    excluded: [
      "Yala National Park entry permits (paid at gate or pre-arranged at official rates)",
      "Lunch on full-day safaris unless requested",
      "Personal expenses and optional tracker tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Early Pickup & Transfer to Yala Gate",
        location: "Tissamaharama / Yala",
        driveTime: "About 2.5 hours from Galle or 2 hours from Ella",
        description:
          "Your driver picks you up from your hotel early so you reach the park gate as wildlife starts moving. Switch into your private 4x4 safari jeep.",
        highlights: ["Private hotel pickup", "Meet your local tracker"],
        meals: "Breakfast box on morning drives",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 2,
        title: "Private 4x4 Game Drive Inside Yala",
        location: "Yala National Park",
        description:
          "Drive through dry forest, rocky outcrops, and coastal lagoons looking for leopards, elephants, mugger crocodiles, and peacocks. Your tracker keeps a respectful distance from every animal.",
        highlights: ["Leopard territory", "Coastal lagoons", "Ethical wildlife viewing"],
        meals: "Drinking water included",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 3,
        title: "Return Transfer to Your Hotel",
        location: "Your Hotel",
        description:
          "Exit the park after your half-day or full-day drive and relax in your air-conditioned car on the ride back to your hotel.",
        highlights: ["Flexible finish time", "Direct hotel drop-off"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
    ],
    faqs: [
      {
        question: "Should I pick a morning, afternoon, or full-day safari?",
        answer:
          "Morning drives start early when temperatures are cool and cats are often still on the tracks. Full-day drives let you reach quieter parts of the park.",
      },
      {
        question: "Can I do Yala as a day trip from Galle or Mirissa?",
        answer:
          "Yes. Expect an early start and about 2.5 hours' drive each way via the Southern Expressway, or stay one night near Yala for a slower morning.",
      },
      {
        question: "Are leopard sightings guaranteed?",
        answer:
          "No—Yala is a wild park, so sightings can never be promised. Your tracker knows fresh tracks and quiet waterholes to give you the best fair chance.",
      },
    ],
    relatedSlugs: [
      "udawalawe-national-park-day-safari",
      "wildlife-weekend-yala-udawalawe",
      "wild-ceylon-safari",
    ],
  },

  // 2. Udawalawe National Park Private Safari
  {
    slug: "udawalawe-national-park-day-safari",
    title: "Udawalawe National Park Private Safari",
    seoTitle: "Udawalawe National Park Private Elephant Safari Day Trip",
    tagline: "Watch wild elephant herds across open grasslands and lakeside trails in a private 4x4.",
    type: "day",
    priceUnit: "per_vehicle",
    category: "Wildlife",
    categories: ["Wildlife", "Nature"],
    tripStyles: ["Family", "Couples", "Solo", "Friends"],
    comfortLevel: "Comfortable",
    durationDays: 1,
    durationNights: 0,
    durationLabel: "Half or full day",
    isDayExperience: true,
    fromPriceUsd: null, // TODO(price): confirm per-vehicle safari + transfer rate
    heroImage: "/images/experiences/elephant-gathering-minneriya.jpg",
    gallery: [
      "/images/experiences/elephant-gathering-minneriya.jpg",
      "/images/destinations/yala.jpg",
      "/images/tours/wild-ceylon-safari.jpg",
    ],
    overview:
      "Udawalawe is one of the best places in Asia to see wild elephants all year round. Open grasslands around the reservoir make sightings clear and relaxed for families and photographers. We never include elephant rides or performing-animal stops—only ethical wild viewing.",
    highlights: [
      "Private 4x4 safari jeep with a local Udawalawe tracker",
      "Strong year-round chance to see wild elephant mothers and calves",
      "Water buffalo, sambar deer, crocodiles, and eagles along the reservoir",
      "Optional stop at the Elephant Transit Home viewing platform (feeding times TODO(verify))",
    ],
    routeSummary: ["Hotel Pickup", "Udawalawe National Park", "Return Transfer"],
    bestSeasons: "Year-round",
    seasonNote:
      "Open year-round with reliable elephant sightings; drier months (May–September and January–March) often bring larger herds to the water.",
    bestMonths: ALL_YEAR_MONTHS,
    suitableFor: ["Families with kids", "Wildlife lovers", "All ages"],
    bestFor: "Families and anyone wanting reliable wild elephant sightings",
    popularRank: 23,
    fitnessLevel: "Easy",
    included: [
      "Private 4x4 safari jeep and local driver-tracker",
      "Optional return car transfer from Galle, Mirissa, Ella, or Colombo",
      "Bottled drinking water during the drive",
    ],
    excluded: [
      "Udawalawe National Park entry permits (paid at gate or pre-arranged)",
      "Elephant Transit Home viewing ticket if added",
      "Meals and optional tracker tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Hotel Pickup & Scenic Drive to Udawalawe",
        location: "Udawalawe",
        driveTime: "About 2.5 hours from Galle or 2 hours from Ella",
        description:
          "Depart your hotel in a private air-conditioned car and travel inland to the park gate, where your 4x4 jeep and tracker wait.",
        highlights: ["Private road transfer", "Meet your local tracker"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 2,
        title: "3 to 4 Hour Private Elephant Safari",
        location: "Udawalawe National Park",
        description:
          "Explore open savannah plains and reservoir shores watching wild elephants graze, bathe, and cross the tracks in peace—never rushed or crowded.",
        highlights: ["Wild elephant herds", "Birdlife & eagles", "Ethical wildlife viewing"],
        meals: "Drinking water included",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 3,
        title: "Optional Transit Home View & Drop-Off",
        location: "Udawalawe / Your Hotel",
        description:
          "Optionally watch orphaned baby elephants from the public viewing deck at the Elephant Transit Home (no touching or feeding) before returning to your hotel.",
        highlights: ["No-contact rehabilitation viewing", "Direct drop-off"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
    ],
    faqs: [
      {
        question: "Is Udawalawe better than Yala for elephants?",
        answer:
          "Yes. Udawalawe has open grasslands and fewer jeeps, making it the most reliable park in Sri Lanka for relaxed wild elephant sightings.",
      },
      {
        question: "Can we combine Udawalawe on our transfer day between Ella and Galle?",
        answer:
          "Yes—Udawalawe sits right between the hill country and the south coast, so many guests do a safari on their transfer day with luggage safely locked in our car.",
      },
      {
        question: "Is it suitable for young children?",
        answer:
          "Yes. The open-top jeep rides are steady, sightings happen quickly, and we can shorten the drive to 3 hours for younger kids.",
      },
    ],
    relatedSlugs: [
      "yala-national-park-day-safari",
      "wildlife-weekend-yala-udawalawe",
      "island-family-expedition",
    ],
  },

  // 3. Colombo City Tour
  {
    slug: "colombo-city-day-tour",
    title: "Colombo City Tour",
    seoTitle: "Colombo Private Half-Day City & Food Tour",
    tagline: "Temples, colonial architecture, bustling Pettah markets, and oceanfront street food.",
    type: "day",
    priceUnit: "per_vehicle",
    category: "Culture",
    categories: ["Culture", "Food"],
    tripStyles: ["Stopover", "Couples", "Family", "Solo"],
    comfortLevel: "Comfortable",
    durationDays: 1,
    durationNights: 0,
    durationLabel: "Half day",
    isDayExperience: true,
    fromPriceUsd: null, // TODO(price): confirm per-vehicle city tour rate
    heroImage: "/images/destinations/colombo.jpg",
    gallery: [
      "/images/destinations/colombo.jpg",
      "/images/experiences/galle-curry-culinary-masterclass.jpg",
    ],
    overview:
      "See the best of Sri Lanka's coastal capital in one easy half-day private tour. Visit Gangaramaya Temple, stroll past Independence Square, wander the spice lanes of Pettah, and finish along Galle Face Green as the sun drops over the Indian Ocean.",
    highlights: [
      "Gangaramaya Temple and lakeside Seema Malaka shrine",
      "Guided walk through colourful Pettah market and Red Mosque exterior",
      "Independence Square, Cinnamon Gardens, and National Museum stop (TODO(verify) open days and hours)",
      "Late-afternoon walk and local snacks along Galle Face Green",
    ],
    routeSummary: ["Colombo Hotel / Port", "Gangaramaya", "Pettah", "Independence Square", "Galle Face"],
    bestSeasons: "Year-round",
    seasonNote:
      "Runs year-round. National Museum and some public buildings close on public holidays and selected weekdays (TODO(verify) current opening days).",
    bestMonths: ALL_YEAR_MONTHS,
    suitableFor: ["First-timers", "Stopovers", "Food lovers", "Cruise passengers"],
    bestFor: "Arrival days, departure days, and short Colombo stopovers",
    popularRank: 24,
    fitnessLevel: "Easy",
    included: [
      "Private air-conditioned car and English-speaking driver-host",
      "Pickup and drop-off from any Colombo hotel or Negombo (surcharge may apply from Negombo)",
      "Bottled drinking water and parking fees",
    ],
    excluded: [
      "Temple or museum entry tickets (paid locally on the day)",
      "Food tastings, meals, and personal shopping",
      "Optional driver tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Gangaramaya Temple & Cinnamon Gardens",
        location: "Central Colombo",
        driveTime: "Short city drives (about 15–25 minutes between stops)",
        description:
          "Start at Gangaramaya Temple and its peaceful lake pavilion, then drive through tree-lined Cinnamon Gardens to Independence Square and the National Museum area.",
        highlights: ["Gangaramaya Temple", "Independence Square", "Colonial heritage"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 2,
        title: "Pettah Market & Fort Walk",
        location: "Pettah & Colombo Fort",
        description:
          "Step into Pettah's lively bazaar streets for spices, fruit, and textiles, and see the red-and-white Jami Ul-Alfar Mosque and restored Dutch Hospital precinct.",
        highlights: ["Pettah spice streets", "Red Mosque", "Old Dutch Hospital"],
        meals: "Optional local tea stop",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 3,
        title: "Galle Face Green & Hotel Drop-Off",
        location: "Galle Face Green",
        description:
          "Finish by the oceanfront promenade where locals fly kites and grill prawn vadai at sunset before heading back to your hotel or the airport.",
        highlights: ["Indian Ocean promenade", "Optional street food snacks"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
    ],
    faqs: [
      {
        question: "What should I wear for temple stops?",
        answer:
          "Bring light clothes that cover your shoulders and knees, plus shoes that slip off easily for Gangaramaya Temple.",
      },
      {
        question: "Can we start or end at Colombo Airport (CMB)?",
        answer:
          "Yes. The airport is about 45–60 minutes from central Colombo via the expressway, making this tour easy to fit around evening flights.",
      },
      {
        question: "Can we focus more on food or shopping?",
        answer:
          "Yes—because your car and driver are private, we can swap museum stops for local cafes, Ceylon tea boutiques, or craft galleries.",
      },
    ],
    relatedSlugs: [
      "kandy-city-day-tour",
      "galle-fort-heritage-walk",
      "2-day-bentota-beach-river-break",
    ],
  },

  // 4. Kandy City Tour
  {
    slug: "kandy-city-day-tour",
    title: "Kandy City Tour",
    seoTitle: "Kandy Private City Tour (Temple of the Tooth & Botanical Gardens)",
    tagline: "Sacred hilltop temples, giant tropical gardens, lake views, and traditional Kandyan drumming.",
    type: "day",
    priceUnit: "per_vehicle",
    category: "Culture",
    categories: ["Culture", "Nature"],
    tripStyles: ["Couples", "Family", "Solo", "Friends"],
    comfortLevel: "Comfortable",
    durationDays: 1,
    durationNights: 0,
    durationLabel: "Half or full day",
    isDayExperience: true,
    fromPriceUsd: null, // TODO(price): confirm per-vehicle Kandy day tour rate
    heroImage: "/images/destinations/kandy.jpg",
    gallery: [
      "/images/destinations/kandy.jpg",
      "/images/hero/hero-tea-country.jpg",
    ],
    overview:
      "Discover Sri Lanka's last royal capital at an unhurried pace. Walk under towering palms at Peradeniya Royal Botanic Gardens, look across Kandy Lake from the upper viewpoint, attend a traditional Kandyan dance performance, and visit the Temple of the Sacred Tooth Relic.",
    highlights: [
      "Visit to the UNESCO-listed Temple of the Sacred Tooth Relic (Sri Dalada Maligawa)",
      "Unhurried walk through Peradeniya Royal Botanic Gardens",
      "Kandy Lake, local produce market, and Bahirawakanda hill viewpoint",
      "Evening Kandyan cultural dance and drumming performance (show times TODO(verify))",
    ],
    routeSummary: ["Kandy Hotel", "Peradeniya Gardens", "Kandy Lake & Market", "Temple of the Tooth"],
    bestSeasons: "Year-round",
    seasonNote:
      "Pleasant year-round. During the Esala Perahera festival (typically July or August, dates TODO(verify)), streets are lively and evening traffic is busy.",
    bestMonths: ALL_YEAR_MONTHS,
    suitableFor: ["Culture lovers", "Families", "Couples", "First-timers"],
    bestFor: "Travellers staying in Kandy or visiting from Colombo for the day",
    popularRank: 25,
    fitnessLevel: "Easy",
    included: [
      "Private air-conditioned car and English-speaking driver",
      "Hotel pickup and drop-off in Kandy (day transfers from Colombo or Negombo also available)",
      "Bottled drinking water and parking fees",
    ],
    excluded: [
      "Temple, botanical garden, and cultural show tickets (paid locally)",
      "Meals and optional tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Peradeniya Royal Botanic Gardens",
        location: "Peradeniya",
        driveTime: "About 20 minutes from central Kandy",
        description:
          "Begin in the cooler morning hours walking beneath royal palm avenues, bamboo groves, spice trees, and the orchid house beside the Mahaweli River.",
        highlights: ["Orchid house", "Giant Javan fig tree", "River suspension bridge"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 2,
        title: "Kandy Market, Viewpoint & Lake",
        location: "Central Kandy",
        description:
          "Browse Kandy's central market for local fruit and spices, take in panoramic town views from the hillside, and enjoy lunch overlooking Kandy Lake.",
        highlights: ["Kandy Municipal Market", "Upper Lake viewpoint", "Lakeside stroll"],
        meals: "Lunch at your choice of cafe",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 3,
        title: "Cultural Dance & Temple of the Tooth",
        location: "Sri Dalada Maligawa",
        description:
          "Watch traditional Kandyan drummers and dancers before entering the Temple of the Sacred Tooth Relic for the evening ceremony.",
        highlights: ["Kandyan drumming", "Temple of the Tooth", "Evening oil lamps"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
    ],
    faqs: [
      {
        question: "Can we visit Kandy as a day trip from Colombo?",
        answer:
          "Yes, though it is a full day with about 3 to 3.5 hours' drive each way depending on traffic. Staying one night in Kandy makes the pace much calmer.",
      },
      {
        question: "What dress code is required at the Temple of the Tooth?",
        answer:
          "Shoulders and knees must be covered for all visitors, and shoes are left at the entrance shoe counter.",
      },
      {
        question: "Do you stop at Pinnawala elephant rides?",
        answer:
          "No. We do not include elephant rides or chained-elephant tourist stops on any of our tours.",
      },
    ],
    relatedSlugs: [
      "colombo-city-day-tour",
      "sigiriya-kandy-tea-country-express",
      "ella-scenic-day-trip",
    ],
  },

  // 5. Kitulgala White Water Rafting
  {
    slug: "kitulgala-white-water-rafting-day-trip",
    title: "Kitulgala White Water Rafting",
    seoTitle: "Kitulgala White Water Rafting Full-Day Adventure",
    tagline: "Paddle the forested rapids of the Kelani River with licensed river guides and safety gear.",
    type: "day",
    priceUnit: "per_vehicle",
    category: "Adventure",
    categories: ["Adventure", "Nature"],
    tripStyles: ["Friends", "Couples", "Family", "Solo"],
    comfortLevel: "Comfortable",
    durationDays: 1,
    durationNights: 0,
    durationLabel: "Full day",
    isDayExperience: true,
    fromPriceUsd: null, // TODO(price): confirm per-vehicle transfer + licensed rafting package
    heroImage: "/images/tours/highland-tea-trails-peaks.jpg",
    gallery: [
      "/images/tours/highland-tea-trails-peaks.jpg",
      "/images/destinations/ella.jpg",
    ],
    overview:
      "Head into the lush wet-zone hills of Kitulgala for an exciting white-water rafting session on the Kelani River. Ideal for active travellers and older kids, with full safety briefings, life jackets, helmets, and licensed river guides (TODO(verify) partner operator and current water-level rapid grades).",
    highlights: [
      "Guided white-water rafting run along the scenic Kelani River",
      "Full safety briefing, helmets, life jackets, and licensed river guides (TODO(verify) operator)",
      "Optional waterfall canyoning or calm river swim when water levels allow",
      "Fresh Sri Lankan rice and curry lunch beside the river",
    ],
    routeSummary: ["Hotel Pickup", "Kitulgala River Base", "Kelani River Rapids", "Return Transfer"],
    bestSeasons: "Year-round (water levels vary with rainfall)",
    seasonNote:
      "Water levels and rapid grades vary after heavy highland rain (TODO(verify) seasonal rapid grades and minimum age with licensed local rafting operator).",
    bestMonths: ALL_YEAR_MONTHS,
    suitableFor: ["Adventure seekers", "Friends", "Active families"],
    bestFor: "Active travellers wanting safe, guided river rapids in lush jungle",
    popularRank: 26,
    fitnessLevel: "Active",
    included: [
      "Private air-conditioned return car and driver from Colombo, Kandy, or Galle",
      "Safety briefing and standard rafting gear via licensed local base (TODO(verify) partner)",
      "Riverside local lunch and bottled water",
    ],
    excluded: [
      "Optional extra activities (canyoning, zip-lining, or birdwatching walk)",
      "Dry clothes, water shoes, and personal tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Morning Drive to Kitulgala",
        location: "Kitulgala",
        driveTime: "About 2.5 hours from Colombo or Kandy, about 3.5 hours from Galle",
        description:
          "Travel through rubber and tea country into the green Kelani valley. Arrive at the riverside base, change into swimwear, and join your safety briefing.",
        highlights: ["Scenic valley drive", "Safety briefing & gear fitting"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 2,
        title: "Guided White-Water Rafting on the Kelani River",
        location: "Kelani River",
        description:
          "Spend roughly 90 minutes paddling forested river rapids with a licensed guide steering your raft, pausing in calm pools for a refreshing swim.",
        highlights: ["Guided river rapids", "Rainforest canyon views", "Calm swim pools"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 3,
        title: "Riverside Lunch & Return Drive",
        location: "Kitulgala / Your Hotel",
        description:
          "Shower, change into dry clothes, and enjoy a hot rice-and-curry lunch overlooking the water before your private drive back.",
        highlights: ["Hot riverside lunch", "Comfortable return transfer"],
        meals: "Lunch included",
        accommodationType: "Pickup from your hotel",
      },
    ],
    faqs: [
      {
        question: "Do I need prior rafting experience?",
        answer:
          "No. Beginners are welcome when river levels are moderate, and a licensed guide stays in every raft. Basic swimming comfort is recommended.",
      },
      {
        question: "What should I pack for Kitulgala?",
        answer:
          "Bring quick-dry clothes, secure sandals or water shoes (no loose flip-flops), a towel, sunscreen, and a full dry change of clothes.",
      },
      {
        question: "Can rafting be cancelled in heavy rain?",
        answer:
          "Yes—if river levels rise too high for safe rafting, our partner operator will postpone or switch to a safe nature alternative.",
      },
    ],
    relatedSlugs: [
      "adams-peak-overnight-climb",
      "upper-diyaluma-falls-day-trip",
      "sinharaja-rainforest-day-trip",
    ],
  },

  // 6. Adam's Peak (Sri Pada) Overnight Climb
  {
    slug: "adams-peak-overnight-climb",
    title: "Adam's Peak (Sri Pada) Overnight Climb",
    seoTitle: "2-Day Adam's Peak (Sri Pada) Overnight Sunrise Climb",
    tagline: "Climb Sri Lanka's sacred mountain under starlight for sunrise above the clouds.",
    type: "short-break",
    priceUnit: "per_person",
    category: "Hiking",
    categories: ["Hiking", "Culture"],
    tripStyles: ["Friends", "Solo", "Couples"],
    comfortLevel: "Budget",
    durationDays: 2,
    durationNights: 1,
    durationLabel: "2 days / 1 night",
    isDayExperience: false,
    fromPriceUsd: null, // TODO(price): confirm 2-day private transport + guesthouse rate
    heroImage: "/images/hero/hero-tea-country.jpg",
    gallery: [
      "/images/hero/hero-tea-country.jpg",
      "/images/destinations/nuwara-eliya.jpg",
      "/images/destinations/ella.jpg",
    ],
    overview:
      "Make the iconic pilgrimage climb up Adam's Peak (Sri Pada) from Nallathanniya. Rest at a simple mountain guesthouse in the evening, start climbing around 2:00 AM along lit stone steps, and watch sunrise cast the peak's triangular shadow over the hills. Fitness note: the climb involves thousands of steep stairs up and down—good knee health and steady fitness are needed.",
    highlights: [
      "Private transfer to Nallathanniya base village through tea country",
      "Overnight base room to rest before the 2:00 AM climb and shower afterwards",
      "Sunrise above the cloud sea at the sacred summit shrine",
      "Unhurried recovery breakfast before your onward drive",
    ],
    routeSummary: ["Pickup", "Hatton / Nallathanniya", "Adam's Peak Summit", "Onward Drop-Off"],
    bestSeasons: "December to May (pilgrimage season)",
    seasonNote:
      "Main pilgrimage season runs roughly from December Poya to May Vesak Poya when trail lights and tea stalls are open (TODO(verify) exact Poya season dates). Off-season climbs are dark, wet, and often misty.",
    bestMonths: ADAMS_PEAK_MONTHS,
    suitableFor: ["Fit hikers", "Culture seekers", "Solo & friends"],
    bestFor: "Fit hikers wanting a sacred sunrise climb above the clouds",
    popularRank: 27,
    fitnessLevel: "Active",
    included: [
      "Private air-conditioned car and driver to and from Nallathanniya",
      "1 night at a clean, simple guesthouse near the trailhead with breakfast",
      "Optional local trail companion on request",
    ],
    excluded: [
      "Warm layers, headlamp, and hiking shoes",
      "Trailside tea, snacks, lunches, and dinners",
      "Optional tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Drive to Nallathanniya & Early Rest",
        location: "Nallathanniya (Hatton)",
        driveTime: "About 3.5 hours from Kandy or 4.5 hours from Colombo/Galle",
        description:
          "Travel through misty tea hills past Castlereagh Reservoir to Nallathanniya village. Eat an early dinner and sleep by 8:00 PM ahead of your night ascent.",
        highlights: ["Castlereagh Reservoir views", "Early dinner & rest"],
        meals: "None",
        accommodationType: "Simple mountain guesthouse near trailhead",
      },
      {
        day: 2,
        title: "Night Climb to Summit Sunrise & Recovery",
        location: "Adam's Peak / Onward Transfer",
        description:
          "Begin climbing around 2:00 AM (typically 3 to 4 hours up at a steady pace). Watch sunrise from the summit, descend carefully to your guesthouse for a hot shower and breakfast, then continue to Ella, Kandy, or the coast.",
        highlights: ["Starlit stone stairs", "Summit sunrise & shadow", "Hot shower & breakfast"],
        meals: "Breakfast",
        accommodationType: "Departure",
      },
    ],
    faqs: [
      {
        question: "How hard is the Adam's Peak climb?",
        answer:
          "It is a steep stair climb—over 5,000 steps each way. Take it slow, wear supportive shoes, and expect sore calves the next day, especially on the descent.",
      },
      {
        question: "How cold does it get at the summit?",
        answer:
          "While you warm up climbing, waiting at the summit before sunrise can feel chilly and windy. Pack a fleece or light jacket, hat, and water.",
      },
      {
        question: "Should I avoid weekends and Poya full-moon nights?",
        answer:
          "Yes—weeknights outside Poya holidays are much quieter. Poya nights are deeply atmospheric but queues near the summit can move very slowly.",
      },
    ],
    relatedSlugs: [
      "horton-plains-worlds-end-day-trip",
      "kitulgala-white-water-rafting-day-trip",
      "ella-hill-country-by-train",
    ],
  },

  // 7. Horton Plains & World's End Day Trip
  {
    slug: "horton-plains-worlds-end-day-trip",
    title: "Horton Plains & World's End",
    seoTitle: "Horton Plains & World's End Guided Day Hike",
    tagline: "Walk cloud-forest grasslands at dawn to World's End cliff and Baker's Falls.",
    type: "day",
    priceUnit: "per_vehicle",
    category: "Hiking",
    categories: ["Nature", "Hiking"],
    tripStyles: ["Couples", "Friends", "Solo", "Family"],
    comfortLevel: "Comfortable",
    durationDays: 1,
    durationNights: 0,
    durationLabel: "Full day",
    isDayExperience: true,
    fromPriceUsd: null, // TODO(price): confirm per-vehicle Horton Plains transfer rate
    heroImage: "/images/destinations/nuwara-eliya.jpg",
    gallery: [
      "/images/destinations/nuwara-eliya.jpg",
      "/images/hero/hero-tea-country.jpg",
      "/images/destinations/ella.jpg",
    ],
    overview:
      "Start before dawn to reach Sri Lanka's highest plateau while skies are crisp and clear. Follow the well-marked loop trail across misty grasslands and cloud forest to Mini World's End, the sheer drop at World's End, and Baker's Falls before afternoon clouds roll in.",
    highlights: [
      "Early-morning arrival for the clearest views at World's End cliff",
      "Scenic loop trail past Mini World's End and Baker's Falls",
      "Spot sambar deer, endemic highland birds, and mossy cloud forest",
      "Private return transport from Nuwara Eliya, Haputale, or Ella",
    ],
    routeSummary: ["Hotel Pickup", "Horton Plains Gate", "World's End & Baker's Falls Loop", "Return"],
    bestSeasons: "January to April & July to September",
    seasonNote:
      "Views at World's End are clearest before 9:30 AM before mist rises from the valley. Park rules prohibit single-use plastics at the entrance check.",
    bestMonths: HIGHLAND_DRY_MONTHS,
    suitableFor: ["Walkers", "Nature lovers", "Photographers", "Couples"],
    bestFor: "Nature walkers staying in Nuwara Eliya, Haputale, or Ella",
    popularRank: 28,
    fitnessLevel: "Moderate",
    included: [
      "Private air-conditioned car and driver from Nuwara Eliya, Haputale, or Ella",
      "Fuel, mountain road tolls, and parking fees",
      "Reusable water bottle refill advice (no single-use plastic inside park)",
    ],
    excluded: [
      "Horton Plains National Park entry tickets (paid at park gate)",
      "Picnic breakfast (most hotels pack one on request)",
      "Optional local naturalist guide and tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Pre-Dawn Pickup & Highland Ascent",
        location: "Nuwara Eliya / Pattipola",
        driveTime: "About 1 hour from Nuwara Eliya, 1.5 hours from Haputale, or 2 hours from Ella",
        description:
          "Leave your hotel early with a packed breakfast and climb winding mountain roads to the Horton Plains entrance gate.",
        highlights: ["Early highland sunrise", "Plastic-free park check"],
        meals: "Bring hotel breakfast box",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 2,
        title: "Guided or Self-Guided Loop Hike",
        location: "Horton Plains National Park",
        description:
          "Walk the roughly 3-hour circular trail (about 9 km) across open patana grasslands to World's End cliff and down rocky steps to Baker's Falls.",
        highlights: ["World's End escarpment", "Baker's Falls", "Sambar deer & birdlife"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 3,
        title: "Tea Stop & Return to Your Hotel",
        location: "Your Hotel",
        description:
          "Warm up with a cup of hot Ceylon tea at the highland cafe or a nearby estate before returning to your hotel by early afternoon.",
        highlights: ["Hot highland tea", "Afternoon free to rest"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
    ],
    faqs: [
      {
        question: "How long does the Horton Plains walk take?",
        answer:
          "Most travellers take 3 to 3.5 hours at an easy, photo-friendly pace. Parts of the trail near Baker's Falls are rocky and uneven.",
      },
      {
        question: "Why do we have to leave so early?",
        answer:
          "Thick cloud usually blankets World's End by late morning. Reaching the cliff between 7:30 and 9:00 AM gives you the best chance of a clear view.",
      },
      {
        question: "What should I bring?",
        answer:
          "Wear closed walking shoes, bring a light rain jacket and warm layer for the chilly start, and carry water in a reusable bottle—plastic wrappers are removed at the gate.",
      },
    ],
    relatedSlugs: [
      "ella-scenic-day-trip",
      "adams-peak-overnight-climb",
      "ella-hill-country-by-train",
    ],
  },

  // 8. Upper Diyaluma Falls Adventure
  {
    slug: "upper-diyaluma-falls-day-trip",
    title: "Upper Diyaluma Falls Adventure",
    seoTitle: "Upper Diyaluma Falls Guided Hike & Natural Pools Day Trip",
    tagline: "Hike above Sri Lanka's second-highest waterfall to swim in natural rock pools with a local guide.",
    type: "day",
    priceUnit: "per_vehicle",
    category: "Adventure",
    categories: ["Adventure", "Nature"],
    tripStyles: ["Friends", "Couples", "Solo"],
    comfortLevel: "Comfortable",
    durationDays: 1,
    durationNights: 0,
    durationLabel: "Full day",
    isDayExperience: true,
    fromPriceUsd: null, // TODO(price): confirm per-vehicle transfer + local guide rate
    heroImage: "/images/destinations/ella.jpg",
    gallery: [
      "/images/destinations/ella.jpg",
      "/images/tours/highland-tea-trails-peaks.jpg",
    ],
    overview:
      "Leave the main Ella viewpoints behind and head to the top of Diyaluma Falls. Walk across grassy ridges and village trails with a local guide to reach tiered infinity pools overlooking the southern plains. Safety note: hike and swim only with a guide, stay well back from slippery cliff edges, and note that water levels vary with rain (TODO(verify) daily trail conditions).",
    highlights: [
      "Guided hike from Poonagala village down to Upper Diyaluma rock pools",
      "Sweeping hill-country views above a 220-metre waterfall drop",
      "Safe swimming only in calm upper pools when water levels allow (conditions TODO(verify))",
      "Private return transport from Ella, Haputale, or Wellawaya",
    ],
    routeSummary: ["Ella / Haputale Pickup", "Poonagala Trailhead", "Upper Diyaluma Pools", "Return"],
    bestSeasons: "January to April & June to September",
    seasonNote:
      "Trail safety and swimming depend heavily on recent highland rainfall (TODO(verify) water flow locally on the morning of travel; never swim after heavy rain).",
    bestMonths: ["Jan", "Feb", "Mar", "Apr", "Jun", "Jul", "Aug", "Sep"],
    suitableFor: ["Active hikers", "Couples", "Friends", "Nature lovers"],
    bestFor: "Active travellers staying in Ella or Haputale seeking a wild waterfall hike",
    popularRank: 29,
    fitnessLevel: "Active",
    included: [
      "Private air-conditioned car and driver from Ella or Haputale",
      "Local village trail guide for the Upper Diyaluma hike",
      "Bottled drinking water",
    ],
    excluded: [
      "Lunch, snacks, and swimwear/towels",
      "Optional guide and driver tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Drive to Poonagala & Meet Your Local Guide",
        location: "Poonagala / Koslanda",
        driveTime: "About 1.5 hours from Ella or 1 hour from Haputale",
        description:
          "Travel south through tea estates to the upper trailhead, where your local village guide meets you and checks current river conditions.",
        highlights: ["Mountain estate drive", "Local safety check"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 2,
        title: "Guided Ridge Hike & Natural Rock Pools",
        location: "Upper Diyaluma Falls",
        description:
          "Hike roughly 45 minutes along grassy hills to the upper cascades. Relax by the pools, swim only where your guide confirms it is safe, and enjoy picnic snacks with valley views.",
        highlights: ["Upper waterfall pools", "Panoramic valley views", "Guided safety"],
        meals: "Bring picnic snacks or stop for local lunch after",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 3,
        title: "Lower Falls Viewpoint & Return",
        location: "Diyaluma Bridge / Your Hotel",
        description:
          "Pause at the roadside bridge below to admire the full height of Diyaluma Falls from the bottom before returning to your hotel.",
        highlights: ["Lower waterfall viewpoint", "Relaxed return drive"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
    ],
    faqs: [
      {
        question: "Why do I need a local guide for Upper Diyaluma?",
        answer:
          "The trail crosses unmarked village paths and high grass, and rock edges near the falls get very slippery. A local guide knows safe pools and current water flow.",
      },
      {
        question: "Is it safe to swim at the edge of the waterfall?",
        answer:
          "Only in calm upper pools away from the main drop, and only when water flow is low. After heavy rain, currents become dangerous and swimming is skipped.",
      },
      {
        question: "What footwear is best?",
        answer:
          "Wear grippy trainers or hiking sandals—avoid smooth flip-flops on wet rock and steep grass paths.",
      },
    ],
    relatedSlugs: [
      "ella-scenic-day-trip",
      "horton-plains-worlds-end-day-trip",
      "kitulgala-white-water-rafting-day-trip",
    ],
  },

  // 9. 2-Day Bentota Beach & River Break
  {
    slug: "2-day-bentota-beach-river-break",
    title: "2-Day Bentota Beach & River Break",
    seoTitle: "2-Day Bentota Beach, Mangrove River & Wellness Short Break",
    tagline: "Easy coastal escape from Colombo with golden sand, a quiet mangrove boat trip, and luxury hotel options.",
    type: "short-break",
    priceUnit: "per_person",
    category: "Beach",
    categories: ["Beach", "Wellness"],
    tripStyles: ["Couples", "Luxury", "Family", "Stopover"],
    comfortLevel: "Luxury",
    durationDays: 2,
    durationNights: 1,
    durationLabel: "2 days / 1 night",
    isDayExperience: false,
    fromPriceUsd: null, // TODO(price): confirm 2-day Comfortable & Luxury hotel rates
    heroImage: "/images/destinations/unawatuna.jpg",
    gallery: [
      "/images/destinations/unawatuna.jpg",
      "/images/experiences/ayurveda-wellness-retreat.jpg",
      "/images/destinations/galle.jpg",
    ],
    overview:
      "Unwind on Bentota's wide golden beach just south of Colombo. Ideal at the start or end of a longer Sri Lanka trip, this two-day break pairs a quiet mangrove boat cruise on the Bentota River with optional Ayurveda spa time and Geoffrey Bawa's Lunuganga garden.",
    highlights: [
      "Private expressway transfer from Colombo or the airport (about 1.5–2 hours)",
      "Peaceful morning boat safari through Bentota River mangroves",
      "Wide palm-lined beach with boutique and luxury hotel options",
      "Optional visit to Geoffrey Bawa's Lunuganga Garden or Brief Garden (TODO(verify) open hours)",
    ],
    routeSummary: ["Colombo / Airport", "Bentota Beach & River", "Colombo / Galle"],
    bestSeasons: "November to April",
    seasonNote:
      "Calmest sea for swimming from November to April; luxury resorts and river cruises run year-round.",
    bestMonths: SOUTH_WEST_MONTHS,
    suitableFor: ["Couples", "Luxury travellers", "Weekend breaks", "Pre-flight rest"],
    bestFor: "A calm luxury beach & river getaway close to Colombo",
    popularRank: 30,
    fitnessLevel: "Easy",
    included: [
      "Private air-conditioned car and driver both ways",
      "1 night at a handpicked Bentota boutique or luxury beachfront hotel with breakfast",
      "Private Bentota River mangrove boat trip",
    ],
    excluded: [
      "Optional Lunuganga Garden ticket, spa treatments, or water sports",
      "Lunches, dinners, and personal tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Transfer to Bentota & Sunset Beach Time",
        location: "Bentota",
        driveTime: "About 1.5 to 2 hours from Colombo or Airport",
        description:
          "Drive south along the expressway to Bentota. Check into your beachfront resort, enjoy an optional Ayurveda massage, and watch sunset along the quiet sand.",
        highlights: ["Expressway transfer", "Beachfront relaxation", "Optional spa session"],
        meals: "None",
        accommodationType: "Boutique or luxury Bentota beach resort",
      },
      {
        day: 2,
        title: "Bentota River Mangrove Cruise & Onward Transfer",
        location: "Bentota / Colombo or Galle",
        description:
          "Take a calm morning boat ride through shaded mangrove tunnels spotting kingfishers and water monitors. Optionally stop at Lunuganga Garden before heading to Colombo, the airport, or Galle.",
        highlights: ["Mangrove boat safari", "Optional Bawa garden visit", "Flexible drop-off"],
        meals: "Breakfast",
        accommodationType: "Departure",
      },
    ],
    faqs: [
      {
        question: "Can we choose a Comfortable 4-star hotel instead of Luxury?",
        answer:
          "Yes. We can quote either a comfortable boutique hotel or a 5-star beachfront resort depending on your budget.",
      },
      {
        question: "Is Bentota close enough to Colombo Airport for my last night?",
        answer:
          "Yes—it is roughly 1.5 to 2 hours via the Southern Expressway, making it one of the easiest beach finishes before an international flight.",
      },
      {
        question: "Do you include turtle hatcheries where guests hold baby turtles?",
        answer:
          "No. We never support holding or touching turtles; if you want a conservation visit, we only suggest ethical, no-contact observation.",
      },
    ],
    relatedSlugs: [
      "galle-southern-coast-escape",
      "ayurveda-wellness-retreat",
      "colombo-city-day-tour",
    ],
  },

  // 10. Ella Scenic Day Trip
  {
    slug: "ella-scenic-day-trip",
    title: "Ella Scenic Day Trip",
    seoTitle: "Ella Scenic Full-Day Tour (Nine Arches Bridge, Little Adam's Peak & Tea)",
    tagline: "Nine Arches Bridge, Little Adam's Peak, Ravana Falls, a tea estate, and an optional short train leg.",
    type: "day",
    priceUnit: "per_vehicle",
    category: "Nature",
    categories: ["Nature", "Hiking"],
    tripStyles: ["Couples", "Friends", "Family", "Solo"],
    comfortLevel: "Comfortable",
    durationDays: 1,
    durationNights: 0,
    durationLabel: "Full day",
    isDayExperience: true,
    fromPriceUsd: null, // TODO(price): confirm per-vehicle Ella day tour rate
    heroImage: "/images/experiences/scenic-blue-train.jpg",
    gallery: [
      "/images/experiences/scenic-blue-train.jpg",
      "/images/destinations/ella.jpg",
      "/images/experiences/tea-plucking-highlands.jpg",
    ],
    overview:
      "Take in Ella's favourite mountain sights in one well-paced private day. Walk through tea slopes to Little Adam's Peak, watch a train cross Nine Arches Bridge, pause at Ravana Falls, visit a local tea factory, and add a short scenic train hop between Demodara and Ella (seat availability TODO(verify)).",
    highlights: [
      "Easy morning walk up Little Adam's Peak for sweeping Ella Gap views",
      "Nine Arches stone railway bridge timed around passing trains (schedule TODO(verify))",
      "Optional short scenic train leg between Ella and Demodara (seats TODO(verify))",
      "Working Ceylon tea plantation visit and Ravana Falls viewpoint",
    ],
    routeSummary: ["Ella Hotel", "Little Adam's Peak", "Nine Arches Bridge", "Tea Estate", "Ravana Falls"],
    bestSeasons: "January to April & June to September",
    seasonNote:
      "Clear mountain mornings are best from January to April and June to September. Reserved hill-country train seats sell out early (TODO(verify) availability on your dates).",
    bestMonths: ["Jan", "Feb", "Mar", "Apr", "Jun", "Jul", "Aug", "Sep"],
    suitableFor: ["First-timers", "Couples", "Families", "Photographers"],
    bestFor: "Anyone wanting all of Ella's highlights in one relaxed day",
    popularRank: 31,
    fitnessLevel: "Moderate",
    included: [
      "Private air-conditioned car and local driver for the full day",
      "Hotel pickup and drop-off in Ella, Bandarawela, or Haputale",
      "Bottled drinking water and parking fees",
    ],
    excluded: [
      "Optional train ticket and tea factory tasting fee",
      "Lunch, cafe stops, and optional tips",
    ],
    itinerary: [
      {
        day: 1,
        title: "Little Adam's Peak & Nine Arches Bridge",
        location: "Ella",
        driveTime: "Short local hops (about 10–20 minutes between stops)",
        description:
          "Start early with the gentle 45-minute walk up Little Adam's Peak while valley views are crisp. Continue down to Nine Arches Bridge to watch a passing blue train.",
        highlights: ["Little Adam's Peak", "Nine Arches Bridge", "Tea-slope walk"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 2,
        title: "Optional Short Train Ride & Tea Factory",
        location: "Demodara / Halpe",
        description:
          "Optionally ride one scenic stop on the hill railway while your driver meets you at the station, then tour a working tea factory to see how Ceylon tea is rolled and graded.",
        highlights: ["Demodara loop railway", "Ceylon tea tasting"],
        meals: "Lunch at a local Ella cafe",
        accommodationType: "Pickup from your hotel",
      },
      {
        day: 3,
        title: "Ravana Falls & Hotel Drop-Off",
        location: "Ravana Falls / Your Hotel",
        description:
          "Pause at Ravana Falls for photos on the valley road before returning to your hotel in Ella by late afternoon.",
        highlights: ["Ravana Falls viewpoint", "Flexible pace"],
        meals: "None",
        accommodationType: "Pickup from your hotel",
      },
    ],
    faqs: [
      {
        question: "Can I do Ella as a day trip from Galle or Mirissa?",
        answer:
          "It is possible with a very early start (about 3 to 3.5 hours each way), though we recommend staying at least one night in Ella so you aren't rushed.",
      },
      {
        question: "Is Little Adam's Peak suitable for beginners?",
        answer:
          "Yes. The path is well-worn with stone steps near the top and takes most visitors 35 to 45 minutes up.",
      },
      {
        question: "Are reserved train seats guaranteed?",
        answer:
          "Sri Lanka Railways releases reserved seats on a fixed schedule and they sell quickly, so we check availability as soon as you share your dates.",
      },
    ],
    relatedSlugs: [
      "ella-hill-country-by-train",
      "upper-diyaluma-falls-day-trip",
      "horton-plains-worlds-end-day-trip",
    ],
  },
];
