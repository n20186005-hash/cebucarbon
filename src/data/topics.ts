export type TopicCategory =
  | 'Food & Dining'
  | 'Coffee & Drinks'
  | 'Cultural & Historic Walking'
  | 'Local Shopping & Experiences'
  | 'Routes & Logistics';

export interface TopicFaq {
  q: string;
  a: string;
}

export interface TopicSection {
  heading: string;
  body: string;
}

export interface TopicGlance {
  label: string;
  value: string;
}

export interface Topic {
  slug: string;
  category: TopicCategory;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  sections: TopicSection[];
  faqs: TopicFaq[];
  related: string[];
  updated: string;
  glance?: TopicGlance[];
}

export const topicsUpdated = 'October 2026';

export const TOPICS: Topic[] = [
  // ───────────────────────── Food & Dining ─────────────────────────
  {
    slug: 'puto-maya-sikwate-carbon',
    category: 'Food & Dining',
    title: 'Puto Maya & Sikwate near Carbon Market',
    metaTitle: 'Puto Maya & Sikwate near Carbon Market Cebu — Where to Try',
    metaDescription:
      'Where to find puto maya (steamed sticky rice) with sikwate (hot chocolate) near Carbon Market Cebu, plus what it costs and when to go.',
    intro:
      'Puto maya is steamed glutinous rice shaped into little mounds and served with ripe mango and sikwate, a thick local hot chocolate. It is a classic Cebu breakfast and a common early-morning buy near Carbon Market, where vendors sell it to market-goers and commuters before the heat builds.',
    glance: [
      { label: 'Best time', value: '5:30–9:00 am' },
      { label: 'Typical cost', value: '₱20–₱50 per set' },
      { label: 'From Carbon', value: '5–10 min walk' },
    ],
    sections: [
      {
        heading: 'What puto maya and sikwate are',
        body: 'Puto maya is made from sticky rice steamed in banana-leaf-lined molds, then paired with slices of ripe mango. Sikwate is tablea-based hot chocolate — roasted cacao tablets dissolved in milk or water — often gently spiced. Together they are the Cebu version of a portable, filling breakfast.',
      },
      {
        heading: 'Where to find them around Carbon',
        body: 'Look for small pushcarts and low stalls near the market’s outer edges and along the walk toward Plaza Sugbo and the Basilica. They are mobile and seasonal, so the surest method is to arrive early and follow where locals queue. Ask a vendor “Asa ang puto maya?” if you do not spot one right away.',
      },
      {
        heading: 'How to order and pay',
        body: 'Point at a mound, say how many you want, and add “sikwate” if you want the hot chocolate. Bring small bills and coins; these are cash stalls. Eat it while warm — the mango-paired set is best within minutes of buying.',
      },
    ],
    faqs: [
      { q: 'What time is puto maya sold near Carbon?', a: 'Mostly early morning, roughly 5:30 to 9:00 am, because it is a breakfast item. Stalls thin out by mid-morning.' },
      { q: 'How much does puto maya with sikwate cost?', a: 'Typically ₱20 to ₱50 for a set, depending on portion and whether sikwate is included. Prices are indicative and set by the stall.' },
      { q: 'Is it safe to eat street puto maya?', a: 'Choose a busy stall with fast turnover and eat it fresh and warm. If you are unsure about water or ice, stick to the rice and mango and skip any cold add-on.' },
    ],
    related: ['carbon-breakfast', 'carbon-night-market-food', 'halo-halo-carbon'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-lechon-stalls',
    category: 'Food & Dining',
    title: 'Lechon (Roast Pork) near Carbon Market',
    metaTitle: 'Lechon Stalls near Carbon Market Cebu — Where to Buy',
    metaDescription:
      'Where to buy lechon (Cebu roast pork) around Carbon Market, how much it costs, and how to order by the kilo.',
    intro:
      'Cebu lechon is spit-roasted whole pig with crisp skin and a seasoned belly, famous across the Philippines. Around Carbon and the wider downtown area you can buy it by weight from roast shops and market carveries, especially on weekends and fiesta days.',
    glance: [
      { label: 'Best for', value: 'Weekends, fiestas' },
      { label: 'Cost', value: '₱500–₱700 / kg (indicative)' },
      { label: 'From Carbon', value: '5–15 min by tricycle' },
    ],
    sections: [
      {
        heading: 'What makes Cebu lechon different',
        body: 'Cebu-style lechon is typically seasoned inside the cavity with herbs, lemongrass and spices, then slow-roasted so the skin blisters into crackling. It is often eaten with a vinegar-based dipping sauce (sawsawan) rather than heavy gravy.',
      },
      {
        heading: 'Where to buy near Carbon',
        body: 'Dedicated lechon shops sit on downtown side streets and near market access roads, while some market stalls sell by-the-kilo packs. For a known brand, plan a short tricycle ride; for a cheaper everyday cut, ask at the market meat section. Confirm the price per kilo before they weigh it.',
      },
      {
        heading: 'Ordering tips',
        body: 'Say how many kilos you want and whether you prefer more “balat” (skin) or meat. Bring cash and a container; many shops will pack it for you. On the day before a fiesta, order ahead or go early because popular shops sell out.',
      },
    ],
    faqs: [
      { q: 'How much is lechon per kilo in Cebu?', a: 'Indicatively ₱500 to ₱700 per kilogram at dedicated shops, less at market carveries. Prices move with supply and the shop, so confirm before weighing.' },
      { q: 'Can I buy a small amount, not a whole pig?', a: 'Yes. Most shops sell by the kilo or by the pack, so you can try a portion without ordering a whole lechon.' },
      { q: 'Is lechon safe to eat from a market stall?', a: 'Buy from a busy stall with fast turnover and eat it the same day. Reheat thoroughly if you are not eating it immediately.' },
    ],
    related: ['pungko-pungko-carenderia', 'carbon-seafood-cooked', 'carbon-night-market-food'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-seafood-cooked',
    category: 'Food & Dining',
    title: 'Cooked Seafood & Market Meals near Carbon',
    metaTitle: 'Cooked Seafood & Market Meals near Carbon Market Cebu',
    metaDescription:
      'Where to eat cooked seafood and market-style meals near Carbon Market, from carinderias to seafood stalls, and what to expect on price.',
    intro:
      'Because Carbon is a major fish and seafood hub, the streets around it are a good place to eat simply cooked seafood and rice meals. Options range from carinderias (small eateries) to stalls that will cook or plate fresh catch for you.',
    glance: [
      { label: 'Meal cost', value: '₱60–₱150' },
      { label: 'Best time', value: 'Lunch, 10 am–2 pm' },
      { label: 'From Carbon', value: 'Walk or short tricycle' },
    ],
    sections: [
      {
        heading: 'Carinderia vs cooked-seafood stall',
        body: 'A carinderia serves ready-cooked viands with rice by the plate — cheap, fast and local. A seafood stall may let you pick fish or shellfish and have it grilled, fried or souped. The carinderia is best for a quick meal; the stall is best if you want something specific and fresh.',
      },
      {
        heading: 'Where to look',
        body: 'Start inside the market food zone and the rows near the produce area, then widen to the food hub at Pusô Village and downtown eateries. Follow the local line — a long queue of office workers is the best quality signal.',
      },
      {
        heading: 'Price and payment',
        body: 'A plate of rice and a seafood viand usually runs ₱60 to ₱150, more for premium shellfish. Cash is fastest; bring small bills. Ask the price per plate before sitting down so there are no surprises.',
      },
    ],
    faqs: [
      { q: 'Where can I eat cooked seafood near Carbon Market?', a: 'Inside the market food zone, the Pusô Village food hub, and downtown carinderias. Follow where locals queue for the freshest, fastest turnover.' },
      { q: 'How much is a seafood meal there?', a: 'Indicatively ₱60–₱150 for rice plus a viand, higher for shellfish. Confirm the per-plate price first.' },
      { q: 'Can they cook fish I buy at the market?', a: 'Some stalls offer cooking or will point you to a nearby eatery that does. It is not guaranteed, so ask before buying.' },
    ],
    related: ['carbon-night-market-food', 'pungko-pungko-carenderia', 'street-food-safety'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-night-market-food',
    category: 'Food & Dining',
    title: 'Carbon Night Market Food',
    metaTitle: 'Carbon Night Market Food Cebu — What to Eat After Dark',
    metaDescription:
      'A guide to eating at the Carbon night market in Cebu: best stalls, typical dishes, price range and how to get there after dark.',
    intro:
      'As the wholesale morning slows, Carbon and its surroundings shift to an evening food scene — grilled skewers, rice meals, snacks and drinks. It is a casual, low-cost way to eat like a local once the daytime heat eases.',
    glance: [
      { label: 'Best time', value: '5 pm–10 pm' },
      { label: 'Budget', value: '₱50–₱200' },
      { label: 'From Carbon core', value: 'Inside the market area' },
    ],
    sections: [
      {
        heading: 'What the night scene looks like',
        body: 'Expect a mix of permanent food stalls and pop-up grills. Grilled pork, chicken and seafood skewers, pusô, noodles and fried snacks are common, with fruit shakes and buko juice for drinks. It is lively but informal.',
      },
      {
        heading: 'How to choose safely',
        body: 'Pick a stall that is busy and cooking to order. Keep raw and cooked food separate, wash your hands or use sanitizer, and bring cash. Avoid items left sitting in the open heat without a heat source.',
      },
      {
        heading: 'Getting there and back',
        body: 'The night stalls are around the same downtown blocks as the daytime market. A taxi or ride app is the easiest way back to your hotel after dark, especially if you are carrying food.',
      },
    ],
    faqs: [
      { q: 'Is there a night market at Carbon?', a: 'Yes, the area has an evening food scene of stalls and grills once the daytime wholesale slows, roughly from late afternoon into the evening.' },
      { q: 'What food is sold at the Carbon night market?', a: 'Grilled skewers, rice meals, pusô, noodles, fried snacks and fruit drinks are typical. Offerings shift by stall and night.' },
      { q: 'Is the Carbon night market safe at night?', a: 'It is generally busy and local, but take normal city precautions: secure your bag, use a taxi for the trip back, and stay in well-lit, populated stalls.' },
    ],
    related: ['street-food-safety', 'carbon-seafood-cooked', 'carbon-bars-pub'],
    updated: topicsUpdated,
  },
  {
    slug: 'pungko-pungko-carenderia',
    category: 'Food & Dining',
    title: 'Pungko-Pungko & Carinderia near Carbon',
    metaTitle: 'Pungko-Pungko & Carinderia near Carbon Market Cebu',
    metaDescription:
      'What pungko-pungko (sit-on-the-floor eateries) and carinderias are near Carbon Market, what to eat and how much it costs.',
    intro:
      'Pungko-pungko are humble eateries where you sit on low benches (or the floor) around trays of fried food and point at what you want. Near Carbon, carinderias and pungko-pungko are the cheapest, most local way to eat a hot rice meal.',
    glance: [
      { label: 'Cost', value: '₱30–₱100 / dish' },
      { label: 'Style', value: 'Point & share' },
      { label: 'From Carbon', value: '5–10 min walk' },
    ],
    sections: [
      {
        heading: 'How pungko-pungko works',
        body: 'Trays of fried pork, chicken, fish, egg and vegetables sit in the center. You point, they count the pieces, and you eat with rice. It is shareable and fast, and you pay per piece or per plate.',
      },
      {
        heading: 'Where to find them',
        body: 'They cluster on side streets around the market and along the walk to downtown. The clue is a low bench, a fan and a crowd of locals. Ask “Asa ang pungko-pungko?” if you need a pointer.',
      },
      {
        heading: 'What to order',
        body: 'Start with crispy pork belly or fried chicken, a boiled egg, and a vegetable side, plus unlimited or served rice. Add a vinegar dip. Cash only, and bring small bills for an easy split.',
      },
    ],
    faqs: [
      { q: 'What is pungko-pungko?', a: 'It is a local eatery where you sit low and pick fried food from shared trays, paying per piece. It is casual, cheap and very Cebuano.' },
      { q: 'How much is a pungko-pungko meal?', a: 'Typically ₱30 to ₱100 per dish plus rice. You control the cost by how many pieces you pick.' },
      { q: 'Are carinderias near Carbon hygienic?', a: 'Choose busy ones with fast turnover and visible cooking. Eat hot food while hot, and use your own sanitizer as a precaution.' },
    ],
    related: ['carbon-breakfast', 'carbon-seafood-cooked', 'street-food-safety'],
    updated: topicsUpdated,
  },
  {
    slug: 'street-food-safety',
    category: 'Food & Dining',
    title: 'Street Food Safety near Carbon Market',
    metaTitle: 'Street Food Safety near Carbon Market Cebu — Practical Tips',
    metaDescription:
      'How to enjoy street food around Carbon Market safely: what to look for, what to avoid, and how to handle water, ice and hygiene.',
    intro:
      'Street food around Carbon is part of the experience, and most locals eat it daily. The key is to choose well and avoid a few avoidable risks — heat, ice, raw handling and stray stalls.',
    glance: [
      { label: 'Golden rule', value: 'Busy stall + hot food' },
      { label: 'Carry', value: 'Cash, sanitizer' },
      { label: 'Avoid', value: 'Uniced drinks if unsure' },
    ],
    sections: [
      {
        heading: 'Pick by turnover and heat',
        body: 'A stall with a long local line and food cooked to order is the safest bet — high turnover means fresher stock. Avoid trays of food sitting in the open heat without a heat source, especially seafood and mayo-based items.',
      },
      {
        heading: 'Water, ice and drinks',
        body: 'For drinks, bottled water and sealed beverages are simplest. If you are unsure about the ice source, skip ice or choose bottled. Fruit shakes from a busy stall are usually fine, but use your judgment.',
      },
      {
        heading: 'Personal hygiene on the go',
        body: 'Bring hand sanitizer and tissues, since public restrooms are pay-per-use and not always stocked. Keep your phone and wallet secured in a closed bag, and eat standing or at a clean counter rather than handling food with dirty hands.',
      },
    ],
    faqs: [
      { q: 'Is street food at Carbon safe to eat?', a: 'Mostly yes if you choose busy stalls with fast turnover and eat food cooked hot. Avoid items left in the heat and unknown ice.' },
      { q: 'Can I drink the water or ice?', a: 'Prefer bottled water and sealed drinks. If unsure about ice, ask for no ice or buy bottled.' },
      { q: 'What should I carry for food safety?', a: 'Small cash, hand sanitizer, tissues and a reusable bag. A closed cross-body bag keeps valuables safe in the crowd.' },
    ],
    related: ['carbon-night-market-food', 'pungko-pungko-carenderia', 'carbon-breakfast'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-breakfast',
    category: 'Food & Dining',
    title: 'Breakfast near Carbon Market',
    metaTitle: 'Breakfast near Carbon Market Cebu — Early Food Options',
    metaDescription:
      'Where and what to eat for breakfast near Carbon Market, from puto maya to carinderia rice meals, and the best time to go.',
    intro:
      'Carbon is at its most alive in the early morning, which is also the best time for breakfast. You can eat cheaply and locally before the market heat and crowds peak.',
    glance: [
      { label: 'Best time', value: '5:30–9:00 am' },
      { label: 'Cost', value: '₱30–₱100' },
      { label: 'From Carbon', value: 'On-site & nearby' },
    ],
    sections: [
      {
        heading: 'Classic local breakfast',
        body: 'Puto maya with ripe mango and sikwate is the iconic buy, along with pan de sal from bakeries and hot coffee. Carinderias open early with rice, egg, dried fish (bangus, danggit) and meat viands.',
      },
      {
        heading: 'Where to go',
        body: 'Start at the market food zone and the stalls near the entrances, then widen to downtown bakeries and the Pusô Village food hub. Early is better — selection shrinks by mid-morning.',
      },
      {
        heading: 'Timing your meal',
        body: 'Aim to finish breakfast by 9 am, when produce shopping is best and before the worst heat. If you come later, carinderias and bakeries still cover you, but the street puto maya stalls may be gone.',
      },
    ],
    faqs: [
      { q: 'What is a typical Cebu breakfast near Carbon?', a: 'Puto maya with mango and sikwate, pan de sal with coffee, or a carinderia rice meal with egg and dried fish.' },
      { q: 'What time should I eat breakfast there?', a: 'From about 5:30 to 9:00 am for the street stalls; carinderias and bakeries cover later.' },
      { q: 'Is breakfast cheap near Carbon?', a: 'Yes — often ₱30 to ₱100 for a filling local meal.' },
    ],
    related: ['puto-maya-sikwate-carbon', 'pungko-pungko-carenderia', 'sikwate-hot-chocolate'],
    updated: topicsUpdated,
  },
  {
    slug: 'halo-halo-carbon',
    category: 'Food & Dining',
    title: 'Halo-Halo & Local Sweets near Carbon',
    metaTitle: 'Halo-Halo & Local Sweets near Carbon Market Cebu',
    metaDescription:
      'Where to find halo-halo and local Filipino sweets near Carbon Market, what is in it and how much it costs.',
    intro:
      'Halo-halo is the famous Filipino shaved-ice dessert layered with sweet beans, coconut, fruit, leche flan and evaporated milk. Around Carbon and downtown you can find it at dessert stalls, fast-food counters and carinderias.',
    glance: [
      { label: 'Cost', value: '₱50–₱120' },
      { label: 'Best', value: 'Hot afternoons' },
      { label: 'From Carbon', value: '5–10 min walk' },
    ],
    sections: [
      {
        heading: 'What is in halo-halo',
        body: 'It typically combines shaved ice with sweetened beans, jackfruit, coconut strips, banana, ube (purple yam), leche flan and a scoop of ice cream, mixed at the table. Every stall has its own mix, so part of the fun is comparing.',
      },
      {
        heading: 'Where to find it',
        body: 'Look at dessert counters in malls and food hubs (including Pusô Village), plus standalone halo-halo and buko (young coconut) stalls around downtown. They are easiest to spot in the afternoon.',
      },
      {
        heading: 'Ordering and paying',
        body: 'Say “halo-halo” and choose any add-ons like extra ube or ice cream. Cash is normal; bring small bills. Eat it quickly before the ice melts into soup — that is still tasty, just messier.',
      },
    ],
    faqs: [
      { q: 'What is halo-halo?', a: 'A Filipino shaved-ice dessert with sweet beans, fruit, coconut, ube, leche flan and milk, mixed at the table.' },
      { q: 'How much is halo-halo near Carbon?', a: 'Indicatively ₱50 to ₱120 depending on toppings and where you buy it.' },
      { q: 'Where can I get halo-halo downtown?', a: 'Dessert counters in malls, the Pusô Village food hub, and standalone buko/halo-halo stalls around downtown Cebu.' },
    ],
    related: ['buko-juice-mango-shake', 'carbon-cheap-drinks', 'carbon-breakfast'],
    updated: topicsUpdated,
  },

  // ───────────────────────── Coffee & Drinks ─────────────────────────
  {
    slug: 'carbon-cafes-bakeries',
    category: 'Coffee & Drinks',
    title: 'Cafes & Bakeries near Carbon Market',
    metaTitle: 'Cafes & Bakeries near Carbon Market Cebu — Coffee and Rest',
    metaDescription:
      'Where to find cafes and bakeries near Carbon Market for coffee, air-conditioning and a rest from the market heat.',
    intro:
      'If you need a break from the market’s heat and crowds, the area around Carbon and nearby downtown has bakeries for quick snacks and cafes for proper coffee and seating.',
    glance: [
      { label: 'Coffee', value: '₱80–₱180' },
      { label: 'Best use', value: 'Rest & AC' },
      { label: 'From Carbon', value: '5–15 min walk' },
    ],
    sections: [
      {
        heading: 'Bakeries for a quick stop',
        body: 'Local bakery chains and pan de sal outlets are scattered along downtown streets. They are cheap, fast and good for breakfast or a snack with hot coffee, and many open early to catch the market crowd.',
      },
      {
        heading: 'Cafes for a longer rest',
        body: 'A few minutes toward the mall and business blocks you will find cafes with air-conditioning, wi-fi and sockets — useful for regrouping, charging your phone and planning the next stop. Prices rise with the setting.',
      },
      {
        heading: 'How to choose',
        body: 'For a fast, cheap bite, use a bakery. For a sit-down rest with reliable coffee, walk to a cafe. Either way, keep an eye on the time — downtown traffic builds quickly.',
      },
    ],
    faqs: [
      { q: 'Are there cafes near Carbon Market?', a: 'Yes — bakeries are very close, and cafes are a short walk toward the mall and downtown business blocks.' },
      { q: 'How much is coffee near Carbon?', a: 'Bakery coffee is cheap; cafe coffee is typically ₱80 to ₱180 depending on the shop.' },
      { q: 'Where can I rest with AC near the market?', a: 'The mall and nearby cafe chains offer air-conditioning, seating and sockets for a break.' },
    ],
    related: ['carbon-refreshment-stops', 'sikwate-hot-chocolate', 'carbon-cheap-drinks'],
    updated: topicsUpdated,
  },
  {
    slug: 'buko-juice-mango-shake',
    category: 'Coffee & Drinks',
    title: 'Buko Juice & Mango Shakes near Carbon',
    metaTitle: 'Buko Juice & Mango Shakes near Carbon Market Cebu',
    metaDescription:
      'Where to find fresh buko (young coconut) juice and mango shakes near Carbon Market, prices and when they are best.',
    intro:
      'Few things beat a cold buko juice or mango shake in Cebu’s heat. Around Carbon and downtown you can find them at fruit stalls, juice bars and market edges.',
    glance: [
      { label: 'Cost', value: '₱30–₱80' },
      { label: 'Best', value: 'Midday heat' },
      { label: 'From Carbon', value: 'Inside & nearby' },
    ],
    sections: [
      {
        heading: 'Buko juice',
        body: 'Buko is young coconut, served chilled with its water and soft meat. It is naturally hydrating and widely sold from fruit stalls and juice counters. Ask for “buko juice” and confirm if it is freshly opened.',
      },
      {
        heading: 'Mango shakes',
        body: 'Cebu mango is among the best in the world, and a fresh mango shake (not a powdered mix) is worth seeking. Look for a stall blending real fruit; the color should be natural, not neon.',
      },
      {
        heading: 'Safety and price',
        body: 'Prefer drinks made with bottled or purified water and sealed ice. Prices run about ₱30 to ₱80. If the stall looks clean and busy, you are usually fine.',
      },
    ],
    faqs: [
      { q: 'What is buko juice?', a: 'It is the chilled water and soft meat of young coconut, served fresh. It is a natural, hydrating drink common in Cebu.' },
      { q: 'How much is a mango shake near Carbon?', a: 'Indicatively ₱30 to ₱80 for a fresh shake, more at malls and cafes.' },
      { q: 'Are fruit shakes safe?', a: 'Choose busy stalls using bottled water and sealed ice, and drink it fresh. If unsure, buko juice in its shell is the safest bet.' },
    ],
    related: ['carbon-cheap-drinks', 'carbon-refreshment-stops', 'halo-halo-carbon'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-refreshment-stops',
    category: 'Coffee & Drinks',
    title: 'Refreshment Stops near Carbon Market',
    metaTitle: 'Refreshment Stops near Carbon Market Cebu — Cool Down',
    metaDescription:
      'Where to cool down with drinks and shade near Carbon Market, including air-conditioned options and hydration tips.',
    intro:
      'Walking Carbon in Cebu’s heat is tiring. Knowing where to stop for a cold drink, shade and a rest keeps the visit comfortable and safe.',
    glance: [
      { label: 'Tip', value: 'Hydrate often' },
      { label: 'AC option', value: 'Mall / cafes' },
      { label: 'From Carbon', value: 'On-site & nearby' },
    ],
    sections: [
      {
        heading: 'Quick shade and a cold drink',
        body: 'Market edges and the Pusô Village food hub have seats and cold drinks. Step inside periodically to cool down, especially between 10 am and 3 pm when the sun is strongest.',
      },
      {
        heading: 'Air-conditioned breaks',
        body: 'The nearby mall and cafe chains are the most reliable place to truly cool off, charge your phone and reset. Use them as planned rest points rather than waiting until you are exhausted.',
      },
      {
        heading: 'Hydration plan',
        body: 'Carry a water bottle and drink regularly — the “feels-like” temperature is often higher than the number. Electrolyte drinks help on very hot days. Rest in shade every 30–45 minutes.',
      },
    ],
    faqs: [
      { q: 'Where can I rest in AC near Carbon Market?', a: 'The nearby mall and cafe chains offer air-conditioning, seating and sockets for a planned break.' },
      { q: 'How do I stay hydrated at the market?', a: 'Carry water, drink often, and take shade breaks every half hour in peak heat. Electrolyte drinks help on hot days.' },
      { q: 'Is there shade at Carbon?', a: 'Covered halls and the food hub give some shade, but open walkways are exposed — plan indoor breaks.' },
    ],
    related: ['carbon-cafes-bakeries', 'carbon-cheap-drinks', 'buko-juice-mango-shake'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-bars-pub',
    category: 'Coffee & Drinks',
    title: 'Bars & Pubs near Carbon Market',
    metaTitle: 'Bars & Pubs near Carbon Market Cebu — Evening Drinks',
    metaDescription:
      'Where to have a drink in the evening near Carbon Market, from downtown pubs to hotel bars, and how to get back safely.',
    intro:
      'Carbon itself winds down after dark, but downtown Cebu and the nearby business districts have bars and pubs for an evening drink after a market day.',
    glance: [
      { label: 'Area', value: 'Downtown / uptown' },
      { label: 'Cost', value: '₱100–₱300 / drink' },
      { label: 'Transport', value: 'Taxi after dark' },
    ],
    sections: [
      {
        heading: 'Where the nightlife is',
        body: 'Carbon is not a bar district. For a proper pub or bar, head to downtown streets and the uptown business areas (IT Park, Ayala, Fuente), which have more choice and a safer late-night environment.',
      },
      {
        heading: 'What to expect',
        body: 'Prices rise with the venue — a local beer might be ₱100 or less at a basic spot, more at hotel and uptown bars. Happy hours and promos are common uptown on weeknights.',
      },
      {
        heading: 'Getting home',
        body: 'Use a taxi or ride app for the trip back, especially late. Agree the fare or use the meter, and confirm the pin before you get in. Keep your group together.',
      },
    ],
    faqs: [
      { q: 'Are there bars near Carbon Market?', a: 'Not in the market itself; downtown and uptown districts (IT Park, Ayala, Fuente) have the real bar choices.' },
      { q: 'How much is a drink in Cebu?', a: 'A local beer can be around ₱100 or less at basic spots, more at hotel and uptown bars.' },
      { q: 'Is it safe to go out near Carbon at night?', a: 'The market area quiets after dark. Use taxis for the trip to livelier districts and stay aware.' },
    ],
    related: ['carbon-night-market-food', 'carbon-refreshment-stops', 'carbon-safety-guide'],
    updated: topicsUpdated,
  },
  {
    slug: 'sikwate-hot-chocolate',
    category: 'Coffee & Drinks',
    title: 'Sikwate (Hot Chocolate) near Carbon',
    metaTitle: 'Sikwate Hot Chocolate near Carbon Market Cebu — History & Best Spots',
    metaDescription:
      'What sikwate is, its history in Cebu, and where to drink traditional hot chocolate near Carbon Market.',
    intro:
      'Sikwate is traditional Filipino hot chocolate made from tablea — roasted, ground cacao formed into tablets. Near Carbon it is the classic partner to puto maya at breakfast.',
    glance: [
      { label: 'Best time', value: 'Early morning' },
      { label: 'Cost', value: '₱20–₱60' },
      { label: 'From Carbon', value: '5–10 min' },
    ],
    sections: [
      {
        heading: 'The history of tablea',
        body: 'Cacao has a long history in the Philippines, and tablea-making — roasting, grinding and molding cacao — became a household craft. Sikwate is the drink made by dissolving tablea in water or milk, often frothed with a batirol (a wooden whisk).',
      },
      {
        heading: 'What it tastes like',
        body: 'It is thicker and less sweet than powdered hot chocolate, with a gentle bitterness from real cacao. Some add milk; others keep it dark. It pairs naturally with puto maya and ripe mango.',
      },
      {
        heading: 'Where to drink it',
        body: 'Market pushcarts and downtown cafes serve it in the morning; some heritage cafes uptown make tablea drinks all day. For the authentic version, look for “tablea” or “sikwate” on the menu rather than instant cocoa.',
      },
    ],
    faqs: [
      { q: 'What is sikwate?', a: 'Traditional hot chocolate made from tablea (roasted, ground cacao tablets), thicker and less sweet than powdered cocoa.' },
      { q: 'Is sikwate the same as tsokolate?', a: 'They refer to the same cacao drink; “sikwate” is the Visayan term common in Cebu.' },
      { q: 'Where do I get real tablea hot chocolate near Carbon?', a: 'Morning market stalls pair it with puto maya; some downtown and uptown cafes serve tablea drinks all day.' },
    ],
    related: ['puto-maya-sikwate-carbon', 'carbon-cafes-bakeries', 'carbon-breakfast'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-cheap-drinks',
    category: 'Coffee & Drinks',
    title: 'Cheap Drinks near Carbon Market',
    metaTitle: 'Cheap Drinks near Carbon Market Cebu — Budget Hydration',
    metaDescription:
      'Budget drink options near Carbon Market: sari-sari stores, fruit stalls, water refills and what to pay.',
    intro:
      'You do not need a cafe to stay hydrated. Around Carbon, the cheapest drinks come from sari-sari (neighborhood) stores, fruit stalls and refill stations.',
    glance: [
      { label: 'Water', value: '₱10–₱25' },
      { label: 'Juice', value: '₱20–₱50' },
      { label: 'From Carbon', value: 'Every few steps' },
    ],
    sections: [
      {
        heading: 'Sari-sari stores',
        body: 'These small neighborhood stores sell cold water, soda and juice at the lowest prices. They are everywhere around the market edges and residential streets. Buy sealed bottled water for peace of mind.',
      },
      {
        heading: 'Fruit and juice stalls',
        body: 'Fresh buko juice and fruit shakes cost more than soda but are healthier in the heat. Choose busy stalls using bottled water and sealed ice.',
      },
      {
        heading: 'Refill and bulk water',
        body: 'Some stores offer water refills at a few pesos. If you carry a bottle, refilling is the cheapest option, but confirm the source is filtered before relying on it daily.',
      },
    ],
    faqs: [
      { q: 'Where is the cheapest drink near Carbon?', a: 'Sari-sari stores and market stalls sell bottled water and juice for ₱10–₱50, cheaper than cafes.' },
      { q: 'Can I refill my water bottle?', a: 'Some stores offer filtered refills for a few pesos; confirm the source before relying on it.' },
      { q: 'Is bottled water safe to buy there?', a: 'Sealed bottled water from any store is the safest hydration choice at the market.' },
    ],
    related: ['buko-juice-mango-shake', 'carbon-refreshment-stops', 'carbon-cafes-bakeries'],
    updated: topicsUpdated,
  },

  // ──────────────────── Cultural & Historic Walking ────────────────────
  {
    slug: 'magellans-cross-walk',
    category: 'Cultural & Historic Walking',
    title: 'Magellan’s Cross from Carbon Market',
    metaTitle: 'Magellan’s Cross from Carbon Market — Walking Guide',
    metaDescription:
      'How to walk from Carbon Market to Magellan’s Cross in Cebu: distance, time, route and what to see.',
    intro:
      'Magellan’s Cross is a stone kiosk housing a wooden cross planted by Spanish explorers in 1521. It is one of Cebu’s most visited heritage landmarks and an easy walk from Carbon Market.',
    glance: [
      { label: 'Distance', value: '≈600 m' },
      { label: 'Walk', value: '8–12 min' },
      { label: 'Entry', value: 'Free' },
    ],
    sections: [
      {
        heading: 'The walk from Carbon',
        body: 'Exit the market toward Plaza Sugbo, then continue to the small park at the junction of Magallanes and Burgos streets. It is mostly flat and shaded in parts; watch for delivery carts and crossing traffic.',
      },
      {
        heading: 'What you will see',
        body: 'The cross sits inside a octagonal kiosk, with painted ceiling murals depicting the planting of Christianity. The original cross is said to be encased in the present one. It is a working devotional site, so dress modestly and be respectful.',
      },
      {
        heading: 'Combine with the Basilica',
        body: 'The Basilica Minore del Santo Niño is a few steps away, so pair the two. Both are free to enter; the Basilica has its own mass schedule and a small museum.',
      },
    ],
    faqs: [
      { q: 'How far is Magellan’s Cross from Carbon Market?', a: 'About 600 meters, an 8–12 minute walk via Plaza Sugbo.' },
      { q: 'Is Magellan’s Cross free to visit?', a: 'Yes, the kiosk is open and free; it is a public devotional site.' },
      { q: 'What is the best time to walk there?', a: 'Early morning or late afternoon to avoid heat and crowds; the area is busiest midday and on Sundays.' },
    ],
    related: ['basilica-santo-nino', 'colon-street-walk', 'downtown-cebu-walking-route'],
    updated: topicsUpdated,
  },
  {
    slug: 'basilica-santo-nino',
    category: 'Cultural & Historic Walking',
    title: 'Basilica Minore del Santo Niño from Carbon',
    metaTitle: 'Basilica Minore del Santo Niño from Carbon Market — Visit Guide',
    metaDescription:
      'Walking from Carbon Market to the Basilica Minore del Santo Niño: route, what to see, dress code and timing.',
    intro:
      'The Basilica Minore del Santo Niño is the oldest Catholic church in the Philippines and home to the Santo Niño (Child Jesus) image. It is a short walk from Carbon and the natural next stop after Magellan’s Cross.',
    glance: [
      { label: 'Distance', value: '≈650 m' },
      { label: 'Walk', value: '9–13 min' },
      { label: 'Entry', value: 'Free' },
    ],
    sections: [
      {
        heading: 'The walk',
        body: 'From Carbon, head to Plaza Sugbo and then to the Basilica on Osmeña Boulevard. The path is flat and busy; keep to the sidewalks and use crossings. A tricycle covers it in a few minutes if you prefer.',
      },
      {
        heading: 'What to see',
        body: 'The church, the bell tower and the museum (the Museo de Santo Niño) are the highlights. The Santo Niño image is venerated in a dedicated chapel; expect queues on Fridays and during festivals.',
      },
      {
        heading: 'Dress and conduct',
        body: 'Cover shoulders and knees; scarves are sometimes lent at the entrance. Keep voices low, and be mindful of mass times when the nave is full. Photos are fine outside; inside, be discreet.',
      },
    ],
    faqs: [
      { q: 'How do I walk from Carbon to the Basilica?', a: 'Via Plaza Sugbo to Osmeña Boulevard, about 650 meters or 9–13 minutes on foot.' },
      { q: 'Is the Basilica free?', a: 'Yes, entry is free; the museum may have a small donation box.' },
      { q: 'What should I wear?', a: 'Modest clothing covering shoulders and knees; the entrance sometimes lends cover-ups.' },
    ],
    related: ['magellans-cross-walk', 'cebu-churches-walk', 'yap-sandiego-house'],
    updated: topicsUpdated,
  },
  {
    slug: 'fort-san-pedro',
    category: 'Cultural & Historic Walking',
    title: 'Fort San Pedro from Carbon Market',
    metaTitle: 'Fort San Pedro from Carbon Market — Walking Guide',
    metaDescription:
      'How to reach Fort San Pedro from Carbon Market on foot: route, entrance fee, history and tips.',
    intro:
      'Fort San Pedro is a small Spanish colonial fort near the port, a short walk from Carbon via Plaza Independencia. It is the oldest triangular bastion fort in the Philippines.',
    glance: [
      { label: 'Distance', value: '≈900 m' },
      { label: 'Walk', value: '12–16 min' },
      { label: 'Fee', value: 'Small entrance' },
    ],
    sections: [
      {
        heading: 'The route',
        body: 'From Carbon, walk to Plaza Independencia and continue toward the waterfront; the fort sits just beyond the plaza. It is flat and mostly shaded by the plaza’s trees.',
      },
      {
        heading: 'What to see',
        body: 'Walk the ramparts, see the small museum of relics, and enjoy the garden inside the walls. The structure dates to the Spanish era and was used variously as a fort, barracks and prison.',
      },
      {
        heading: 'Visiting tips',
        body: 'There is a small entrance fee (confirm on site; it changes). Mornings are coolest and least crowded. Combine it with Plaza Independencia and the pier for a bay-side loop back toward Carbon.',
      },
    ],
    faqs: [
      { q: 'How far is Fort San Pedro from Carbon?', a: 'Roughly 900 meters via Plaza Independencia, about a 12–16 minute walk.' },
      { q: 'Is there an entrance fee?', a: 'Yes, a small fee applies; confirm the current amount at the gate.' },
      { q: 'What is Fort San Pedro known for?', a: 'It is the oldest triangular bastion fort in the Philippines and a Spanish colonial landmark near the port.' },
    ],
    related: ['plaza-independencia-loop', 'magellans-cross-walk', 'colon-street-walk'],
    updated: topicsUpdated,
  },
  {
    slug: 'colon-street-walk',
    category: 'Cultural & Historic Walking',
    title: 'Colon Street Walk from Carbon Market',
    metaTitle: 'Colon Street Walk from Carbon Market — Old Cebu Guide',
    metaDescription:
      'Walking Colon Street, the oldest street in the Philippines, from Carbon Market: route, history and what to see.',
    intro:
      'Colon Street is considered the oldest street in the Philippines, laid out during the Spanish colonial period. It runs through old downtown and connects naturally with a Carbon market visit.',
    glance: [
      { label: 'Distance', value: '≈1 km' },
      { label: 'Walk', value: '12–18 min' },
      { label: 'Entry', value: 'Open street' },
    ],
    sections: [
      {
        heading: 'The walk',
        body: 'From Carbon, head toward Plaza Sugbo and then along Colon Street into the old commercial core. It is flat but crowded; the sidewalk can be uneven, so closed shoes help.',
      },
      {
        heading: 'History along the way',
        body: 'Colon was the main artery of Spanish and American-era Cebu — theaters, department stores and hotels once lined it. Some heritage facades remain mixed with modern shops and malls.',
      },
      {
        heading: 'What to do',
        body: 'Browse budget shops, peek at old buildings, and stop at a bakery or cafe. It pairs well with Carbon, the Basilica and Plaza Independencia for a half-day old-Cebu loop.',
      },
    ],
    faqs: [
      { q: 'Is Colon Street the oldest street in the Philippines?', a: 'Yes, it is widely regarded as the oldest street, dating to the Spanish colonial period.' },
      { q: 'How do I walk to Colon Street from Carbon?', a: 'Via Plaza Sugbo into old downtown, about 1 km or 12–18 minutes on foot.' },
      { q: 'What is there to see on Colon Street?', a: 'Heritage facades, budget shops, old malls and bakeries, mixed with modern downtown life.' },
    ],
    related: ['downtown-cebu-walking-route', 'carbon-market-photography', 'yap-sandiego-house'],
    updated: topicsUpdated,
  },
  {
    slug: 'yap-sandiego-house',
    category: 'Cultural & Historic Walking',
    title: 'Yap-Sandiego Ancestral House from Carbon',
    metaTitle: 'Yap-Sandiego Ancestral House from Carbon — Visit Guide',
    metaDescription:
      'How to reach the Yap-Sandiego Ancestral House from Carbon Market, what to see and the entrance fee.',
    intro:
      'The Yap-Sandiego Ancestral House is a well-preserved 19th-century Chinese-Filipino (bahay na bato) home in old Parian, a short walk or tricycle ride from Carbon.',
    glance: [
      { label: 'Distance', value: '≈1.1 km' },
      { label: 'Walk', value: '14–18 min' },
      { label: 'Fee', value: 'Small donation' },
    ],
    sections: [
      {
        heading: 'Getting there',
        body: 'From Carbon, walk through Plaza Sugbo and Parian toward Mabini Street, or take a short tricycle. The house is in the old Chinese quarter, near the Heritage Monument.',
      },
      {
        heading: 'What to see',
        body: 'It is a museum home with period furniture, Chinese and Filipino decor, and a tranquil garden. Guides explain the family history and the bahay na bato architecture (stone lower level, wood upper level).',
      },
      {
        heading: 'Tips',
        body: 'There is a small entrance donation that supports upkeep; confirm on site. Mornings are quietest. Combine it with the Heritage Monument and a Parian walk.',
      },
    ],
    faqs: [
      { q: 'How do I get to Yap-Sandiego House from Carbon?', a: 'Walk through Parian toward Mabini Street, about 1.1 km, or take a short tricycle.' },
      { q: 'Is there an entrance fee?', a: 'A small donation is requested to support maintenance; confirm the amount on site.' },
      { q: 'What is special about the house?', a: 'It is a preserved 19th-century bahay na bato, a Chinese-Filipino ancestral home with period interiors.' },
    ],
    related: ['cebu-churches-walk', 'colon-street-walk', 'downtown-cebu-walking-route'],
    updated: topicsUpdated,
  },
  {
    slug: 'cebu-churches-walk',
    category: 'Cultural & Historic Walking',
    title: 'Cebu Churches Walk from Carbon',
    metaTitle: 'Cebu Churches Walk from Carbon Market — Heritage Route',
    metaDescription:
      'A walking route of Cebu’s historic churches starting from Carbon Market, including the Basilica and nearby chapels.',
    intro:
      'Cebu is the cradle of Christianity in the Philippines, so a church walk fits naturally with a Carbon visit. The Basilica Minore del Santo Niño is the anchor, with other chapels and the cathedral nearby.',
    glance: [
      { label: 'Stops', value: '3–5 churches' },
      { label: 'Time', value: '2–4 hours' },
      { label: 'From Carbon', value: 'Walking loop' },
    ],
    sections: [
      {
        heading: 'Core route',
        body: 'Carbon → Magellan’s Cross → Basilica del Santo Niño → Cebu Metropolitan Cathedral → nearby chapels. All are within about 1.5 km, mostly flat.',
      },
      {
        heading: 'What each offers',
        body: 'The Basilica holds the Santo Niño image; the Metropolitan Cathedral is the archdiocesan seat; smaller chapels add quiet corners. Dress modestly and check mass schedules so you do not disrupt services.',
      },
      {
        heading: 'Practical notes',
        body: 'Start early to beat heat and crowds. Keep a lightweight scarf for cover-ups. A tricycle bridges longer gaps if the walk gets tiring.',
      },
    ],
    faqs: [
      { q: 'Which churches can I walk to from Carbon?', a: 'Magellan’s Cross, Basilica del Santo Niño, Cebu Metropolitan Cathedral and nearby chapels, all within ~1.5 km.' },
      { q: 'How long is the church walk?', a: 'Plan 2–4 hours depending on how many you enter and how long you linger.' },
      { q: 'What should I wear?', a: 'Modest clothing covering shoulders and knees; bring a scarf for cover-ups at entrances.' },
    ],
    related: ['basilica-santo-nino', 'magellans-cross-walk', 'yap-sandiego-house'],
    updated: topicsUpdated,
  },
  {
    slug: 'downtown-cebu-walking-route',
    category: 'Cultural & Historic Walking',
    title: 'Downtown Cebu Walking Route from Carbon',
    metaTitle: 'Downtown Cebu Walking Route from Carbon Market — Half-Day Loop',
    metaDescription:
      'A practical half-day walking loop from Carbon Market through old downtown Cebu’s heritage and food stops.',
    intro:
      'This loop strings Carbon with the city’s key heritage sites and a food break, designed so you walk mostly flat, shaded streets and end back near the market.',
    glance: [
      { label: 'Distance', value: '≈3 km loop' },
      { label: 'Time', value: '3–5 hours' },
      { label: 'Pace', value: 'Relaxed' },
    ],
    sections: [
      {
        heading: 'The loop',
        body: 'Carbon → Plaza Sugbo → Magellan’s Cross → Basilica → Cebu Metropolitan Cathedral → Colon Street → Plaza Independencia → Fort San Pedro → back via the bay. About 3 km total.',
      },
      {
        heading: 'When to do it',
        body: 'Start at 7–8 am to catch the market at its best and avoid midday heat. Take a food break at the Pusô Village hub or a carinderia around late morning.',
      },
      {
        heading: 'Making it easier',
        body: 'If legs tire, a tricycle or taxi bridges any leg. Keep water, a hat and cash. The loop is walkable but uneven sidewalks mean closed shoes.',
      },
    ],
    faqs: [
      { q: 'What is the best downtown Cebu walking loop from Carbon?', a: 'Carbon → Plaza Sugbo → Magellan’s Cross → Basilica → Cathedral → Colon → Plaza Independencia → Fort San Pedro and back, about 3 km.' },
      { q: 'How long does the loop take?', a: 'Roughly 3–5 hours with a food break and photos.' },
      { q: 'Is the loop flat?', a: 'Yes, downtown Cebu is mostly flat, though sidewalks can be uneven.' },
    ],
    related: ['carbon-half-day-itinerary', 'fort-san-pedro', 'colon-street-walk'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-market-photography',
    category: 'Cultural & Historic Walking',
    title: 'Carbon Market Photography Guide',
    metaTitle: 'Carbon Market Photography Guide — Best Times & Tips',
    metaDescription:
      'The best time and spots to photograph Carbon Market, plus etiquette and safety tips for photographers.',
    intro:
      'Carbon Market is a photographer’s subject: color, texture, vendors’ hands and the rhythm of a working market. Timing and respect make the difference between a great shot and an intrusive one.',
    glance: [
      { label: 'Best light', value: '6–9 am' },
      { label: 'Gear', value: 'Prime / zoom' },
      { label: 'Rule', value: 'Ask first' },
    ],
    sections: [
      {
        heading: 'Best times to shoot',
        body: 'Early morning (6–9 am) has soft light, fewer crowds and the wholesale energy. Late afternoon gives warm light and food-smoke atmosphere. Avoid harsh midday unless you want hard contrast.',
      },
      {
        heading: 'Where to point the camera',
        body: 'Produce and flower rows, the fish and meat section, the Taboan dried-fish area, and the street life toward the Basilica. Elevated walkways and building edges give context shots of the whole market.',
      },
      {
        heading: 'Etiquette and safety',
        body: 'Ask before a close-up of a person; buying something from a stall you photograph is good manners. Keep your gear secure, avoid blocking delivery paths, and do not shoot prices or documents not meant for the public.',
      },
    ],
    faqs: [
      { q: 'When is the best light for Carbon Market photos?', a: 'Early morning (6–9 am) for soft light and energy; late afternoon for warm, smoky atmosphere.' },
      { q: 'Can I photograph vendors?', a: 'Ask first. A polite request and buying something from their stall go a long way.' },
      { q: 'Is it safe to bring a camera?', a: 'Yes, but keep it secured in the crowd and avoid blocking delivery carts and walkways.' },
    ],
    related: ['carbon-flower-market-guide', 'downtown-cebu-walking-route', 'carbon-safety-guide'],
    updated: topicsUpdated,
  },

  // ──────────────────── Local Shopping & Experiences ────────────────────
  {
    slug: 'handicrafts-souvenirs-carbon',
    category: 'Local Shopping & Experiences',
    title: 'Handicrafts & Souvenirs near Carbon',
    metaTitle: 'Handicrafts & Souvenirs near Carbon Market Cebu',
    metaDescription:
      'Where to buy handicrafts and souvenirs near Carbon Market: baskets, woven goods, magnets and how to bargain.',
    intro:
      'Beyond food, Carbon and downtown Cebu are good for everyday handicrafts and souvenirs — baskets, woven items, shell crafts and small gifts at local prices.',
    glance: [
      { label: 'Best', value: 'Outer rows' },
      { label: 'Pay', value: 'Cash, bargain' },
      { label: 'From Carbon', value: 'On-site' },
    ],
    sections: [
      {
        heading: 'What to look for',
        body: 'Woven baskets, buntal and buri goods, shell and wood crafts, and small souvenir items are common. Quality varies; handle items and compare two or three stalls before buying.',
      },
      {
        heading: 'Where to shop',
        body: 'The dry-goods and outer commercial rows of the market are the first stop. Nearby downtown shops and malls add more curated options if you want packaging and receipts.',
      },
      {
        heading: 'Bargaining and payment',
        body: 'Small haggling is normal on souvenirs, but keep it friendly. Cash is expected at stalls; bring small bills. Ask permission before photographing a stall’s goods.',
      },
    ],
    faqs: [
      { q: 'Where can I buy souvenirs near Carbon?', a: 'The market’s dry-goods and outer rows, plus nearby downtown shops and malls for curated items.' },
      { q: 'Can I bargain at Carbon?', a: 'Light bargaining is normal on souvenirs; keep it polite and compare stalls first.' },
      { q: 'What local crafts are typical?', a: 'Woven baskets, buri and buntal goods, shell and wood crafts, and small gift items.' },
    ],
    related: ['carbon-vs-mall-shopping', 'dried-fruit-danggit', 'carbon-flower-market-guide'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-flower-market-guide',
    category: 'Local Shopping & Experiences',
    title: 'Carbon Flower Market Guide',
    metaTitle: 'Carbon Flower Market Guide Cebu — Where & How to Buy Flowers',
    metaDescription:
      'Where the flower market (bulaklak) is in Carbon, what flowers to buy, prices and the best time to go.',
    intro:
      'The Carbon flower market (bulaklak) is a row or cluster of flower vendors inside the market district — a top query for visitors. It is the place for bouquets, loose stems and leis for fiestas and occasions.',
    glance: [
      { label: 'Best time', value: 'Early morning' },
      { label: 'Cost', value: '₱50–₱300+' },
      { label: 'From Carbon', value: 'Inside district' },
    ],
    sections: [
      {
        heading: 'Where the flower market is',
        body: 'Flower vendors usually gather in a row or cluster inside the Carbon district, not always with a big sign. If you do not spot it, ask any vendor “Asa ang bulaklak?” (where are the flowers). Because of redevelopment, the exact row can move — confirm on the day.',
      },
      {
        heading: 'What to buy',
        body: 'Roses, mums, orchids, sampaguita leis and mixed bouquets are common. Prices rise on the eve of fiestas, Valentine’s Day and Undás (Nov 1–2). Early morning gives the freshest cut flowers.',
      },
      {
        heading: 'How to buy',
        body: 'Point at what you want, agree the price per stem or bouquet, and bring small bills in a reusable bag. Keep flowers upright and away from the sun; if you are touring after, ask the stall to wrap them for travel.',
      },
    ],
    faqs: [
      { q: 'Where is the flower market in Carbon Market?', a: 'Flower vendors gather in a row or cluster inside the Carbon district; ask vendors “Asa ang bulaklak?” and confirm on the day due to redevelopment.' },
      { q: 'What time is best for flowers?', a: 'Early morning for the freshest cut flowers; prices spike before fiestas, Valentine’s and Undás.' },
      { q: 'How much are flowers at Carbon?', a: 'Indicatively ₱50 to ₱300 or more depending on flower and occasion; confirm per stem or bouquet.' },
    ],
    related: ['carbon-market-photography', 'handicrafts-souvenirs-carbon', 'sinulog-carbon-market'],
    updated: topicsUpdated,
  },
  {
    slug: 'dried-fruit-danggit',
    category: 'Local Shopping & Experiences',
    title: 'Dried Fruit, Danggit & Pasalubong near Carbon',
    metaTitle: 'Dried Fruit, Danggit & Pasalubong near Carbon Market Cebu',
    metaDescription:
      'Where to buy dried fish (danggit), dried fruit and pasalubong (gifts) near Carbon Market, plus packing tips.',
    intro:
      'Carbon’s Taboan area is famous for dried fish, especially danggit (crispy sun-dried rabbitfish) — a classic Cebu pasalubong (gift to bring home). Dried mango and other sweets are nearby.',
    glance: [
      { label: 'Best', value: 'Taboan area' },
      { label: 'Cost', value: 'Per kilo' },
      { label: 'From Carbon', value: '5–10 min walk' },
    ],
    sections: [
      {
        heading: 'Danggit and dried fish',
        body: 'The Taboan dried-fish section is the most recognizable smell of Carbon — smoke, salt and dried seafood. Buy by the kilo, check dryness and smell, and ask the stall to vacuum-pack for travel.',
      },
      {
        heading: 'Dried fruit and sweets',
        body: 'Dried mango, banana chips and other sweets sit in the dry-goods and market edges. They travel better than fish and make easy gifts; check sealed packs for shelf life.',
      },
      {
        heading: 'Packing and customs',
        body: 'For flights, vacuum-sealed dried fish is more acceptable but still check airline and destination rules. Keep receipts. The smell is strong, so double-bag and keep separate from clothes.',
      },
    ],
    faqs: [
      { q: 'Where do I buy danggit near Carbon?', a: 'The Taboan dried-fish section, a short walk from the main market; buy by the kilo and ask for vacuum packing.' },
      { q: 'What is pasalubong?', a: 'It means a gift or souvenir to bring home; danggit, dried mango and sweets are classic Cebu pasalubong.' },
      { q: 'Can I bring dried fish on a plane?', a: 'Vacuum-sealed is better; always check airline and destination customs rules before flying.' },
    ],
    related: ['handicrafts-souvenirs-carbon', 'carbon-vs-mall-shopping', 'carbon-flower-market-guide'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-vs-mall-shopping',
    category: 'Local Shopping & Experiences',
    title: 'Carbon Market vs Malls (e.g. EMall)',
    metaTitle: 'Carbon Market vs Malls (EMall) Cebu — Shopping Comparison',
    metaDescription:
      'How Carbon Market compares with nearby malls like EMall for shopping in Cebu: price, experience and what to buy where.',
    intro:
      'Carbon and the nearby malls (including EMall) serve different needs. Carbon is for fresh food, wholesale prices and local atmosphere; malls are for air-conditioned, fixed-price, branded shopping.',
    glance: [
      { label: 'Carbon', value: 'Fresh, cheap' },
      { label: 'Mall', value: 'AC, fixed' },
      { label: 'From Carbon', value: 'Adjacent' },
    ],
    sections: [
      {
        heading: 'What Carbon does best',
        body: 'Fresh produce, seafood, meat, flowers, dry goods and street food at local prices, with the experience of a working market. Best for bargains and an authentic Cebu morning.',
      },
      {
        heading: 'What the mall does best',
        body: 'Air-conditioning, fixed prices, receipts, brands, and a clean, predictable environment. Good for gifts, electronics and a comfortable break from the heat.',
      },
      {
        heading: 'How to combine them',
        body: 'Use Carbon for food and atmosphere in the morning, then step into a mall to cool down, use the restroom, and buy anything you want packaged and receipted. They are close enough to do both in one trip.',
      },
    ],
    faqs: [
      { q: 'Is Carbon cheaper than the mall?', a: 'For fresh food, wholesale and dry goods, yes. Malls win on comfort, fixed prices and receipts.' },
      { q: 'What should I buy at Carbon vs a mall?', a: 'Carbon for produce, seafood, flowers and snacks; malls for brands, electronics and gifts needing packaging.' },
      { q: 'Can I visit both in one trip?', a: 'Yes — they are close; do Carbon in the morning and use the mall to rest and shop comfortably.' },
    ],
    related: ['handicrafts-souvenirs-carbon', 'dried-fruit-danggit', 'carbon-refreshment-stops'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-night-market-experience',
    category: 'Local Shopping & Experiences',
    title: 'Carbon Night Market Experience',
    metaTitle: 'Carbon Night Market Experience Cebu — What to Expect',
    metaDescription:
      'What the Carbon night market feels like: shopping, food, atmosphere and safety after dark.',
    intro:
      'After the daytime wholesale winds down, Carbon’s surroundings turn into an evening scene of food grills, bargain stalls and local life — a different, more relaxed side of the market.',
    glance: [
      { label: 'Best time', value: '5–10 pm' },
      { label: 'Vibe', value: 'Lively, local' },
      { label: 'From Carbon', value: 'Same district' },
    ],
    sections: [
      {
        heading: 'The atmosphere',
        body: 'String lights, grills, music from stalls and families out for dinner — it is more social than the morning wholesale rush. Expect a mix of permanent stalls and pop-ups.',
      },
      {
        heading: 'What to shop',
        body: 'Cheap clothing, accessories, household items and snacks dominate the evening trade. Prices are negotiable; compare before buying.',
      },
      {
        heading: 'Staying safe',
        body: 'The area is busy and local, but take normal precautions: secure your bag, use a taxi for the trip back, and stay in well-lit, populated lanes.',
      },
    ],
    faqs: [
      { q: 'Is there a night market at Carbon?', a: 'Yes — an evening food and bargain scene appears as the daytime wholesale slows.' },
      { q: 'What can I buy at night?', a: 'Clothing, accessories, household items and street food at local prices.' },
      { q: 'Is it safe at night?', a: 'Generally busy and local; keep valuables secure and take a taxi back to your hotel.' },
    ],
    related: ['carbon-night-market-food', 'carbon-safety-guide', 'sinulog-carbon-market'],
    updated: topicsUpdated,
  },
  {
    slug: 'sinulog-carbon-market',
    category: 'Local Shopping & Experiences',
    title: 'Sinulog & Carbon Market',
    metaTitle: 'Sinulog Festival & Carbon Market Cebu — What to Expect',
    metaDescription:
      'How Sinulog affects Carbon Market: crowds, road closures, shopping and tips for visiting during the festival.',
    intro:
      'Sinulog, held every January in honor of the Santo Niño, is Cebu’s biggest festival. Carbon becomes extremely crowded, and the surrounding streets change with parades and closures.',
    glance: [
      { label: 'When', value: '3rd Sunday, Jan' },
      { label: 'Expect', value: 'Huge crowds' },
      { label: 'From Carbon', value: 'Festival core' },
    ],
    sections: [
      {
        heading: 'What changes',
        body: 'Road closures, more vendors, and far heavier foot traffic around Carbon, Plaza Sugbo and the Basilica. Some stalls move or extend hours; transport slows.',
      },
      {
        heading: 'What to buy',
        body: 'Festival goods — candles, flowers, costumes, food and party supplies — fill the walkways. It is colorful but crowded, and prices for nearby services rise.',
      },
      {
        heading: 'Visiting tips',
        body: 'Go early, secure your bag, and avoid bringing large luggage. If you dislike dense crowds, visit on a non-festival day. Check official advisories for closures before you travel.',
      },
    ],
    faqs: [
      { q: 'When is Sinulog?', a: 'The third Sunday of January each year, with events across the preceding weeks.' },
      { q: 'Is Carbon open during Sinulog?', a: 'Yes, but it is far more crowded and some streets close; expect slower movement and higher prices for nearby services.' },
      { q: 'Is it safe during Sinulog?', a: 'Crowds are large; secure valuables, go early, and follow official advisories and marshal directions.' },
    ],
    related: ['basilica-santo-nino', 'carbon-night-market-experience', 'carbon-safety-guide'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-cooking-ingredients',
    category: 'Local Shopping & Experiences',
    title: 'Cooking Ingredients at Carbon Market',
    metaTitle: 'Cooking Ingredients at Carbon Market Cebu — Shop Like a Local',
    metaDescription:
      'A shopping list and guide for cooking ingredients at Carbon Market: produce, seafood, spices and tips for visitors who cook.',
    intro:
      'If you have a kitchen (or just want to see real Cebu food systems), Carbon is the place to buy ingredients — fresh, cheap and local, from dawn wholesale to daytime retail.',
    glance: [
      { label: 'Best time', value: '5–9 am' },
      { label: 'Pay', value: 'Cash' },
      { label: 'From Carbon', value: 'On-site' },
    ],
    sections: [
      {
        heading: 'What to buy',
        body: 'Tropical fruit and vegetables, fish and seafood, meat, herbs and spices, and dried goods. Seasonal items are cheapest; ask “Pila ni?” (how much) before filling your bag.',
      },
      {
        heading: 'How to shop well',
        body: 'Bring a reusable bag and small cash. Compare stalls, check freshness, and keep raw and cooked separate. The wholesale area is cheapest but busiest before sunrise.',
      },
      {
        heading: 'For visitors who cook',
        body: 'If you have accommodation with a kitchen, buy what you will use the same day. For tropical fruit, let it ripen at your hotel. Avoid ice or unknown water on cut fruit if you are cautious.',
      },
    ],
    faqs: [
      { q: 'Can visitors buy cooking ingredients at Carbon?', a: 'Yes — produce, seafood, meat, herbs and dried goods are all sold; bring cash and a reusable bag.' },
      { q: 'When is the best time to shop for ingredients?', a: '5–9 am for wholesale prices and the freshest arrivals; retail continues through the morning.' },
      { q: 'How do I ask prices in Cebuano?', a: 'Say “Pila ni?” (how much is this); most vendors also understand English.' },
    ],
    related: ['carbon-vs-mall-shopping', 'dried-fruit-danggit', 'carbon-seafood-cooked'],
    updated: topicsUpdated,
  },

  // ──────────────────── Routes & Logistics ────────────────────
  {
    slug: 'carbon-half-day-itinerary',
    category: 'Routes & Logistics',
    title: 'Carbon Market Half-Day Itinerary',
    metaTitle: 'Carbon Market Half-Day Itinerary Cebu — Plan & Route',
    metaDescription:
      'A practical half-day itinerary for Carbon Market: timing, route, food break and nearby heritage stops.',
    intro:
      'With 3–5 hours you can do the market properly and add a heritage loop. The key is to start early, shop, eat, then walk to the Basilica and Fort San Pedro.',
    glance: [
      { label: 'Time', value: '3–5 hours' },
      { label: 'Start', value: '7:00 am' },
      { label: 'Loop', value: '≈3 km' },
    ],
    sections: [
      {
        heading: 'Morning at the market',
        body: 'Arrive by 7 am: walk the produce, seafood and flower sections, then the dry goods and food zone. Take a carinderia or pusô breakfast around 8:30. Keep it to about 1.5–2 hours.',
      },
      {
        heading: 'Heritage loop',
        body: 'From 9:30, walk via Plaza Sugbo to Magellan’s Cross and the Basilica, then to the Metropolitan Cathedral and Colon Street. A tricycle bridges gaps if needed.',
      },
      {
        heading: 'Close by the bay',
        body: 'End at Plaza Independencia and Fort San Pedro around noon, then taxi or walk back to Carbon for a late lunch or the trip home. Adjust for heat and energy.',
      },
    ],
    faqs: [
      { q: 'How do I spend half a day at Carbon?', a: 'Market 1.5–2 hours, then a walking loop to the Basilica, Cathedral and Fort San Pedro, ending near the bay.' },
      { q: 'What time should I start?', a: 'Around 7 am to catch fresh produce and avoid midday heat.' },
      { q: 'Can I do it with a family?', a: 'Yes, but keep the pace relaxed and take shade breaks; see the family route for specifics.' },
    ],
    related: ['carbon-family-accessible-route', 'downtown-cebu-walking-route', 'carbon-from-airport'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-rainy-day-plan',
    category: 'Routes & Logistics',
    title: 'Carbon Market Rainy Day Plan',
    metaTitle: 'Carbon Market Rainy Day Plan Cebu — Indoor & Backup',
    metaDescription:
      'What to do at Carbon Market when it rains: covered areas, indoor backups and transport tips.',
    intro:
      'Cebu’s rain is often a quick downpour, but during the rainy season it can flood low downtown streets. A flexible plan keeps your visit comfortable.',
    glance: [
      { label: 'Carry', value: 'Umbrella, bag' },
      { label: 'Indoor', value: 'Malls, halls' },
      { label: 'From Carbon', value: 'Short hops' },
    ],
    sections: [
      {
        heading: 'At the market in rain',
        body: 'The covered halls and the Pusô Village food hub are the driest places. Walkways get wet and slippery, so wear closed non-slip shoes and watch drains and loading areas.',
      },
      {
        heading: 'Indoor backups',
        body: 'If the rain is heavy, shift to nearby malls for shopping, food and restrooms. Museums like Casa Gorordo and the Basilica museum are calm, dry options.',
      },
      {
        heading: 'Transport in rain',
        body: 'Taxis and ride apps are worth it in heavy rain; jeepneys get crowded and slower. Allow extra time and avoid low, flood-prone streets. If there is a storm signal, postpone the visit.',
      },
    ],
    faqs: [
      { q: 'Is Carbon Market open when it rains?', a: 'Usually yes, but walkways get wet and some open stalls pause; the covered halls and food hub stay usable.' },
      { q: 'Where can I go if it pours?', a: 'Nearby malls, the Basilica museum and Casa Gorordo Museum are dry backups.' },
      { q: 'Is downtown Cebu flood-prone?', a: 'Low streets near the port can flood in heavy rain; allow extra travel time and avoid underpasses.' },
    ],
    related: ['carbon-from-airport', 'carbon-safety-guide', 'carbon-refreshment-stops'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-family-accessible-route',
    category: 'Routes & Logistics',
    title: 'Carbon Market Family & Accessible Route',
    metaTitle: 'Carbon Market Family & Accessible Route Cebu',
    metaDescription:
      'A family-friendly and accessible route through Carbon Market, with seating, stroller and wheelchair tips.',
    intro:
      'Carbon can be overwhelming with children or limited mobility, but a slower, wider-path plan makes it manageable and fun.',
    glance: [
      { label: 'Pace', value: 'Relaxed' },
      { label: 'Time', value: '2–3 hours' },
      { label: 'From Carbon', value: 'Wider aisles' },
    ],
    sections: [
      {
        heading: 'For families with kids',
        body: 'Start in the outer produce aisles (wider, less crowded), do a short food stop, and avoid noon heat. Set a meeting point, bring water and wipes, and keep children away from delivery carts.',
      },
      {
        heading: 'For wheelchairs and seniors',
        body: 'Accessibility is inconsistent: some entrances have steps and are narrow. Use the wider outer aisles and ask security where the best drop-off is. A tricycle or taxi door-to-door saves steps.',
      },
      {
        heading: 'Rest and refuel',
        body: 'Plan seating at the Pusô Village food hub or a carinderia with tables. Build in shade breaks every 30–45 minutes, especially for young children and seniors.',
      },
    ],
    faqs: [
      { q: 'Is Carbon Market OK with kids?', a: 'Yes with a relaxed plan: outer aisles, a food break, and avoiding peak heat and delivery traffic.' },
      { q: 'Is it wheelchair accessible?', a: 'Partly — some areas are narrow with steps; use wider outer aisles and ask security for the best path.' },
      { q: 'Where can we sit and rest?', a: 'The Pusô Village food hub and carinderias with tables offer seating; take shade breaks often.' },
    ],
    related: ['carbon-half-day-itinerary', 'carbon-safety-guide', 'carbon-from-cruise-port'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-from-airport',
    category: 'Routes & Logistics',
    title: 'Carbon Market from Mactan Airport',
    metaTitle: 'Carbon Market from Mactan-Cebu Airport — Transport Guide',
    metaDescription:
      'How to get from Mactan-Cebu International Airport to Carbon Market: taxi, ride app, bus and cost.',
    intro:
      'The airport is on Mactan island, about 30–60 minutes from downtown depending on traffic. The easiest route is a metered taxi or ride app set to “Carbon Market, M. C. Briones St”.',
    glance: [
      { label: 'Time', value: '30–60 min' },
      { label: 'Taxi', value: '₱250–₱600' },
      { label: 'From airport', value: 'Direct ride' },
    ],
    sections: [
      {
        heading: 'Taxi or ride app (easiest)',
        body: 'Use the official airport taxi queue or an app, and enter the exact destination. Agree the meter or in-app fare; avoid “special fixed rates” from unregistered drivers in the arrival hall.',
      },
      {
        heading: 'Cheaper bus + jeepney',
        body: 'A airport shuttle or bus to a city terminal or mall, then a jeepney or taxi downtown, saves money but adds transfers. With luggage, the direct ride is simpler.',
      },
      {
        heading: 'Tips',
        body: 'Carry small cash for the last jeepney hop and tips. Late at night, choose door-to-door transport. Allow extra time in morning and evening rush and in rain.',
      },
    ],
    faqs: [
      { q: 'How far is Carbon from the airport?', a: 'About 30–60 minutes by road depending on traffic.' },
      { q: 'What is the cheapest way?', a: 'Airport bus/shuttle to the city, then jeepney or taxi downtown; the direct taxi is easiest with luggage.' },
      { q: 'How much is a taxi to Carbon?', a: 'Indicatively ₱250–₱600, varying by provider, traffic and time; confirm the meter or app fare.' },
    ],
    related: ['carbon-from-cruise-port', 'carbon-rainy-day-plan', 'carbon-safety-guide'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-from-cruise-port',
    category: 'Routes & Logistics',
    title: 'Carbon Market from Cebu Cruise Port',
    metaTitle: 'Carbon Market from Cebu Cruise Port — Pier to Market Guide',
    metaDescription:
      'How to get from the Cebu cruise port (Pier 1) to Carbon Market: walking, taxi and jeepney options.',
    intro:
      'Cruise ships dock at the Cebu port near downtown, close to Carbon. It is walkable for light travelers, but a short taxi or jeepney is easier with luggage or in the heat.',
    glance: [
      { label: 'Distance', value: '≈1.5 km' },
      { label: 'Walk', value: '18–25 min' },
      { label: 'Taxi', value: '5–10 min' },
    ],
    sections: [
      {
        heading: 'Walking (light luggage)',
        body: 'From Pier 1, walk via Plaza Independencia and along the waterfront toward the market. It is flat but exposed; do it early or late to avoid heat, and watch traffic at crossings.',
      },
      {
        heading: 'Taxi or ride app',
        body: 'The easiest with luggage or in heat — a few minutes to the market. Agree the meter or app fare and confirm the pin before boarding.',
      },
      {
        heading: 'Jeepney',
        body: 'Cheapest, but with cruise luggage it is awkward. If you travel light, look for a “Carbon” or “Plaza Sugbo” sign and confirm with the driver. Keep valuables secure in the crowd.',
      },
    ],
    faqs: [
      { q: 'How far is Carbon from the cruise port?', a: 'About 1.5 km from Pier 1; 18–25 minutes on foot or 5–10 by taxi.' },
      { q: 'Can I walk from the pier to Carbon?', a: 'Yes if you travel light; via Plaza Independencia and the waterfront, flat but exposed to heat.' },
      { q: 'What is easiest with luggage?', a: 'A taxi or ride app — only a few minutes and door-to-door.' },
    ],
    related: ['carbon-from-airport', 'fort-san-pedro', 'carbon-safety-guide'],
    updated: topicsUpdated,
  },
  {
    slug: 'carbon-safety-guide',
    category: 'Routes & Logistics',
    title: 'Carbon Market Safety Guide',
    metaTitle: 'Carbon Market Safety Guide Cebu — Theft, Scams & Tips',
    metaDescription:
      'Practical safety tips for Carbon Market: avoiding theft and scams, transport pitfalls and what foreign tourists should know.',
    intro:
      'Most visitors enjoy Carbon without trouble, but it is a busy working market. Simple precautions go a long way, especially for foreign tourists unfamiliar with the crowd.',
    glance: [
      { label: 'Key', value: 'Secure bag' },
      { label: 'Pay', value: 'Cash, small' },
      { label: 'From Carbon', value: 'Stay aware' },
    ],
    sections: [
      {
        heading: 'Avoiding theft',
        body: 'Use a closed cross-body bag worn in front, keep phones and wallets out of back pockets, and stay alert in dense stalls and on jeepneys. Pickpockets target distracted tourists.',
      },
      {
        heading: 'Transport pitfalls',
        body: 'Agree tricycle fares before boarding; use the meter or app for taxis. Be wary of unregistered “special rate” drivers at the airport. Keep small bills so you are not stuck for change.',
      },
      {
        heading: 'Scams and pressure',
        body: 'Most vendors are honest, but always confirm prices before buying and avoid anyone pulling you into a side deal. If something feels off, walk away. Follow on-site marshals during events and storms.',
      },
    ],
    faqs: [
      { q: 'Is Carbon Market safe for foreign tourists?', a: 'Most visit without trouble; take normal city precautions — secure your bag, use a cross-body strap, and stay alert in crowds.' },
      { q: 'Are there common scams at Carbon?', a: 'Few, but confirm prices before buying and agree tricycle fares upfront; avoid unregistered “special rate” drivers.' },
      { q: 'What should I carry for safety?', a: 'A closed front-worn bag, small cash, phone secured, and awareness of your surroundings in dense areas.' },
    ],
    related: ['street-food-safety', 'carbon-night-market-experience', 'carbon-family-accessible-route'],
    updated: topicsUpdated,
  },
];

export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

export function relatedTopics(slug: string): Topic[] {
  const topic = getTopic(slug);
  if (!topic) return [];
  return topic.related.map((s) => getTopic(s)).filter((t): t is Topic => Boolean(t));
}
