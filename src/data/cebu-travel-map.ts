import type { Lang } from './content';

export const itinerarySlug = 'cebu-travel-map';

export const routeKeys = ['heritage', 'wetlands', 'waterfront', 'family', 'highlands'] as const;

export const placeLinks: Record<string, string> = {
  'Casa Gorordo Museum': 'casa-gorordo-museum',
  'Cebu Metropolitan Cathedral': 'cebu-metropolitan-cathedral',
  'Plaza Independencia': 'plaza-independencia',
  'National Museum Cebu': 'national-museum-cebu',
  'Cebu Ocean Park': 'cebu-ocean-park',
};

export const references = {
  carbon: 'https://etourism.e.gov.ph/places/carbon-market',
  city: 'https://philippines.travel/destinations/cebu-city/index',
  basilica: 'https://santoninodecebubasilica.org/',
  casa: 'https://www.casagorordomuseum.org/',
  wetlands: 'https://lapulapucitygov.ph/barangays/san-vicente',
  birds: 'https://www.lonelyplanet.com/points-of-interest/olango-island-wildlife-sanctuary/1191396',
  lighthouse: 'https://lighthouse.anjoworld.com/',
  museum: 'https://www.nationalmuseum.gov.ph/nmp-cebu-2/',
  group: 'https://reservation.nationalmuseum.gov.ph/',
  aquariumPhone: 'tel:+63328885288',
  tops: 'https://www.topscebu.ph/',
  sirao: 'https://www.cebu.gov.ph/about/',
  weather: 'https://bagong.pagasa.dost.gov.ph/weather/weather-outlook-selected-philippine-cities',
};

type Route = {
  label: string;
  title: string;
  plan: string;
  stops: [name: string, note: string][];
  tip: string;
  sources: [name: string, url: string][];
};

type Guide = {
  title: string;
  meta: string;
  description: string;
  intro: string;
  map: string;
  caption: string;
  north: string;
  channel: string;
  faq: string;
  tips: string;
  source: string;
  districts: string[];
  travelTips: string[];
  questions: [question: string, answer: string][];
  routes: Route[];
};

const links = references;

export const guides: Record<Lang, Guide> = {
  en: {
    title: 'Cebu Travel Map: Five Routes from Carbon Market',
    meta: 'Cebu Travel Map & Itineraries | Carbon Market',
    description: 'Plan five Cebu routes from Carbon Market. Compare walking and ferry transfers, family stops, waterfront views and the Busay highlands.',
    intro: 'Use Carbon Market as your downtown reference point. Walk through old Cebu, follow the port south to the waterfront, or spend a family half-day around South Road Properties. Give Olango’s wetlands and the Busay–Sirao uplands separate outings so you can plan for the tide or traffic.',
    map: 'Cebu and Olango route map',
    caption: 'Schematic only. The colored guides identify the areas and the numbered stops show visit order. Use the directions below for transfers.',
    north: '↑ North',
    channel: 'Mactan Channel',
    faq: 'Frequently asked questions',
    tips: 'Before setting out',
    source: 'Visitor information',
    districts: ['Busay & Sirao', 'Mactan → Olango', 'Downtown Cebu', 'South Road Properties'],
    travelTips: [
      'For the produce section at Carbon, go early and leave the loading lanes clear. Stalls keep their own schedules. Carry small peso notes for stalls, jeepneys and tricycles.',
      'Bring water and sun or rain cover. Check the Cebu forecast before heading out and confirm the last return sailing at the port before taking a ferry.',
      'Save maps, your return meetup point and copies of travel documents offline. Cover shoulders and knees at churches and step aside when services are underway.',
    ],
    questions: [
      ['Which route can I do in two hours?', 'Choose Carbon Market, the basilica and the cathedral on the heritage route. Save Casa Gorordo for a longer morning.'],
      ['Can I start these routes without a car?', 'Yes. Walk the heritage route. For South Road Properties, use a taxi or ride app and switch to designated walkways once there. Take the public ferry to Olango and arrange a local tricycle. For all three upland stops, arrange a driver with a confirmed return.'],
      ['When should I visit Olango for birds?', 'Migration periods often bring more birds around October–November and February–March. Ask the sanctuary which tide and hour suit your date. Species and sightings vary.'],
      ['Which route suits children when it rains?', 'The museum, aquarium and mall offer indoor stops. Skip exposed crossings during heavy rain and use a short ride between venues if needed. Check the aquarium’s entry rules before buying.'],
    ],
    routes: [
      {
        label: 'Heritage', title: 'Old Cebu on foot', plan: '2½–3½ hours · morning walk from Carbon Market to Casa Gorordo.',
        stops: [
          ['Carbon Market', 'Allow 30–45 min early in the morning. Start at M. C. Briones Street for produce and snacks. Market entry is free.'],
          ['Basilica del Santo Niño', 'Walk 5–10 min toward Plaza Sugbo. Give the basilica and nearby Magellan’s Cross 25–40 min. Public worship areas are distinct from the museum. Check Mass schedules and keep entrances clear.'],
          ['Cebu Metropolitan Cathedral', 'Walk 5–10 min back into the old quarter. Allow 15–25 min for the exterior and a quiet visit if public access is available between services.'],
          ['Casa Gorordo Museum', 'Walk 8–15 min into Parian. Allow 45–60 min for the house museum. Check museum hours, paid admission and group arrangements with RAFI.'],
        ],
        tip: 'Start with the produce stalls and let the first church stop follow the day’s service schedule. The walk is self-guided. Check the museum directly for a group visit.',
        sources: [['Philippine tourism · Carbon Market', links.carbon], ['Basilica · services and notices', links.basilica], ['RAFI · Casa Gorordo', links.casa]],
      },
      {
        label: 'Wetlands', title: 'Olango tidal flats', plan: 'A full day from Cebu City · plan a return ferry and allow a buffer at both ports.',
        stops: [
          ['Santa Rosa Port', 'From downtown, allow 45–90 min by road to the Mactan departure pier and roughly 20–30 min on the water, plus the wait. At Santa Rosa, allow 15–30 min to confirm the return and hire a tricycle. Pay through the port’s ticketing point.'],
          ['Olango Wildlife Sanctuary', 'Ride 15–25 min to San Vicente. Allow 60–90 min for the tidal flats and bird observation during daylight. Confirm access, tide and any fees with the sanctuary before the crossing.'],
          ['San Vicente Marine Sanctuary', 'Allow about 5–15 min by local transport within San Vicente and 30–45 min for the mangrove shore. Ask local staff where visitors may go and whether access is open. If closed, return directly to Santa Rosa.'],
        ],
        tip: 'Arrange a tricycle to wait or return for you. Leave time to get back to Santa Rosa before the last confirmed boat. Use designated areas and give birds space.',
        sources: [['Lapu-Lapu City · San Vicente', links.wetlands], ['Olango · tide and transfer guidance', links.birds]],
      },
      {
        label: 'Waterfront', title: 'From the old port to IL Corso', plan: '3–4 hours · walk around the port, then ride south to South Road Properties.',
        stops: [
          ['Plaza Independencia', 'Walk about 12–20 min from Carbon Market. Allow 20–30 min for the public square in daylight, with shade breaks on hot afternoons.'],
          ['Fort San Pedro', 'Walk 2–5 min across the plaza area. Allow 35–55 min for the fort. Confirm admissions and any event closures at the gate.'],
          ['IL Corso', 'Allow 15–35 min by taxi from the port and 45–75 min for the waterfront. The lighthouse climb is a separate paid option. Check the operator’s entry terms and plan the return ride before dusk.'],
        ],
        tip: 'Use a designated pickup point near the plaza for the drive to IL Corso. For the lighthouse, use the operator’s ticket page if you want to climb. The waterfront is a separate stop.',
        sources: [['Philippine tourism · Cebu City', links.city], ['IL Corso Lighthouse · visit and tickets', links.lighthouse]],
      },
      {
        label: 'Family', title: 'Museum, aquarium and an indoor break', plan: '4–6 hours · old port to the SM Seaside complex, with time for lunch.',
        stops: [
          ['National Museum Cebu', 'Walk 12–20 min from Carbon Market. Give one or two galleries 45–75 min in the morning. General admission is free. Groups of 20 or more should book ahead.'],
          ['Cebu Ocean Park', 'Allow 15–35 min by taxi from the museum and 90–150 min inside. It is a paid attraction. Call the park to confirm tickets, redemption and last entry.'],
          ['SM Seaside City Cebu', 'Allow 5–15 min for the transfer across from the park, using a marked crossing where available, and 45–75 min for a meal and rest before the ride back. Normal mall access is separate from paid activities.'],
        ],
        tip: 'Call the aquarium about ticket options once you know the date. Finish food before entering, and allow for ticket redemption. With younger children, shorten the museum stop and schedule lunch before tiredness sets in.',
        sources: [['National Museum Cebu', links.museum], ['National Museum · group booking', links.group], ['Cebu Ocean Park · tickets and access (+63 32 888 5288)', links.aquariumPhone]],
      },
      {
        label: 'Highlands', title: 'Busay to the gardens of Sirao', plan: '4–6 hours including the return drive · start in the city and continue northwest by road.',
        stops: [
          ['Temple of Leah', 'Allow 35–70 min by car from downtown, then 30–45 min for the terraces in daylight. Confirm on-site admission and access.'],
          ['TOPS', 'Drive roughly 10–20 min along the Busay roads. Allow 40–60 min for views and a break. Check the operator’s entry and shuttle details.'],
          ['Sirao Flower Garden', 'Allow 20–35 min farther into the hills and 35–60 min in the garden. Confirm the specific garden pin, admission and current flower conditions before leaving.'],
        ],
        tip: 'Agree the pickup, waiting and return with your driver before leaving Cebu City. TOPS runs its own shuttle from IT Park, a practical option for a TOPS-only outing. If fog sets in, give the garden priority only if local conditions allow.',
        sources: [['Philippine tourism · Cebu City', links.city], ['TOPS · shuttle and entry', links.tops], ['Cebu Province · tourism overview', links.sirao]],
      },
    ],
  },
  fil: {
    title: 'Mapa ng Cebu: Limang Ruta mula sa Carbon Market',
    meta: 'Mapa at mga Ruta sa Cebu | Carbon Market',
    description: 'Pumili ng limang ruta mula sa Carbon Market. Alamin ang lakaran sa lumang Cebu, tawiran sa Olango, pasyalan ng pamilya at pag-akyat sa Busay.',
    intro: 'Gawing pananda ang Carbon Market sa sentro ng Cebu. Lakarin ang lumang lungsod, lumipat sa baybayin ng South Road Properties o ilaan ang kalahating araw sa pamamasyal kasama ang pamilya. Ihiwalay ang lakad sa latian ng Olango at sa kabundukan ng Busay at Sirao para makapagplano ayon sa tubig-dagat at trapiko.',
    map: 'Mapa ng mga ruta sa Cebu at Olango',
    caption: 'Gabay sa direksiyon ang guhit. Ang mga kulay ay tumutukoy sa lugar at ang mga numero ay nagpapakita ng pagkakasunod ng mga hintuan.',
    north: '↑ Hilaga',
    channel: 'Kipot ng Mactan',
    faq: 'Mga madalas itanong',
    tips: 'Bago umalis',
    source: 'Impormasyon sa pagbisita',
    districts: ['Busay at Sirao', 'Mactan → Olango', 'Sentro ng Cebu', 'South Road Properties'],
    travelTips: [
      'Dumating nang maaga sa puwesto ng gulay sa Carbon at huwag humarang sa daanan ng kargamento. Iba-iba ang oras ng mga puwesto. Magdala ng maliliit na perang piso para sa tindahan, jeep at traysikel.',
      'Magdala ng tubig at panangga sa araw o ulan. Tingnan ang lagay ng panahon sa Cebu at itanong sa pantalan ang huling biyahe pauwi bago tumawid.',
      'I-save ang mapa, tagpuan sa pag-uwi at mga kopya ng dokumento kahit walang internet. Takpan ang balikat at tuhod sa simbahan at magbigay-daan habang may misa.',
    ],
    questions: [
      ['Aling ruta ang puwedeng gawin sa loob ng dalawang oras?', 'Dumaan sa Carbon Market, basilika at katedral sa rutang pangkasaysayan. Ilaan ang Casa Gorordo sa mas mahabang umaga.'],
      ['Puwede bang magsimula kahit walang kotse?', 'Oo. Lakarin ang lumang lungsod. Mag-taxi o gumamit ng ride app papunta sa South Road Properties at tumawid sa nakatalagang tawiran. Magbangka at sumakay ng traysikel sa Olango. Para sa tatlong hintuan sa kabundukan, ayusin ang sasakyan pati ang pagbalik.'],
      ['Kailan mainam magmasid ng ibon sa Olango?', 'Madalas mas maraming ibon sa panahon ng migrasyon bandang Oktubre–Nobyembre at Pebrero–Marso. Itanong sa santuwaryo ang angkop na oras at antas ng tubig para sa petsa ninyo.'],
      ['Saan puwedeng pumunta kasama ang mga bata kapag umuulan?', 'May panloob na bahagi ang museo, akwaryum at mall. Kung malakas ang ulan, lumipat sakay ng sasakyan kung kailangan. Basahin ang patakaran ng akwaryum bago bumili.'],
    ],
    routes: [
      {
        label: 'Kasaysayan', title: 'Lakad sa lumang Cebu', plan: '2½–3½ oras · lakad sa umaga mula Carbon Market hanggang Casa Gorordo.',
        stops: [
          ['Carbon Market', 'Maglaan ng 30–45 minuto sa umaga. Magsimula sa M. C. Briones Street para sa gulay at meryenda. Libre ang pasok sa pamilihan.'],
          ['Basilica del Santo Niño', 'Lakarin nang 5–10 minuto patungong Plaza Sugbo. Maglaan ng 25–40 minuto kasama ang malapit na Magellan’s Cross. Hiwalay ang museo sa bahagi ng pagsamba. Tingnan ang oras ng misa.'],
          ['Cebu Metropolitan Cathedral', 'Lakarin nang 5–10 minuto pabalik sa lumang distrito. Maglaan ng 15–25 minuto sa labas at sa loob kung bukas sa publiko sa pagitan ng mga misa.'],
          ['Casa Gorordo Museum', 'Lakarin nang 8–15 minuto patungong Parian. Maglaan ng 45–60 minuto. Tanungin ang RAFI tungkol sa oras, bayad at pag-aayos para sa grupo.'],
        ],
        tip: 'Unahin ang mga nagtitinda ng gulay at iayon ang pagbisita sa simbahan sa oras ng misa. Puwedeng maglakad nang sarili at direktang magtanong sa museo para sa grupo.',
        sources: [['Turismo ng Pilipinas · Carbon Market', links.carbon], ['Basilika · iskedyul at abiso', links.basilica], ['RAFI · Casa Gorordo', links.casa]],
      },
      {
        label: 'Latian', title: 'Ibon at bakawan sa Olango', plan: 'Buong araw mula sa Cebu City · maglaan ng oras sa parehong pantalan at planuhin ang bangkang pabalik.',
        stops: [
          ['Santa Rosa Port', 'Mula sa sentro, maglaan ng 45–90 minuto sa sasakyan papunta sa pantalan sa Mactan at mga 20–30 minuto sa bangka bukod pa sa paghihintay. Sa Santa Rosa, maglaan ng 15–30 minuto para tiyakin ang pagbalik at kumuha ng traysikel. Bumili sa takilya ng pantalan.'],
          ['Olango Wildlife Sanctuary', 'Bumiyahe nang 15–25 minuto patungong San Vicente. Maglaan ng 60–90 minuto sa liwanag ng araw para sa baybaying natatabunan ng tubig at sa pagmamasid ng ibon. Itanong ang oras, kondisyon ng tubig at bayad bago tumawid.'],
          ['San Vicente Marine Sanctuary', 'Mga 5–15 minuto sa lokal na sasakyan at 30–45 minuto sa baybayin ng bakawan. Itanong sa tagapamahala kung bukas at saan maaaring pumunta. Kung sarado, dumiretso pabalik sa Santa Rosa.'],
        ],
        tip: 'Magpahintay ng traysikel o magtakda ng sundo. Bumalik sa Santa Rosa bago ang huling nakumpirmang bangka. Manatili sa pinahihintulutang lugar at lumayo sa mga ibon.',
        sources: [['Lungsod ng Lapu-Lapu · San Vicente', links.wetlands], ['Olango · tubig-dagat at biyahe', links.birds]],
      },
      {
        label: 'Baybayin', title: 'Mula lumang daungan hanggang IL Corso', plan: '3–4 oras · lakad sa lumang daungan, saka sumakay pa-timog sa South Road Properties.',
        stops: [
          ['Plaza Independencia', 'Lakarin nang 12–20 minuto mula sa Carbon Market. Maglaan ng 20–30 minuto habang maliwanag, at magpahinga sa lilim kapag mainit.'],
          ['Fort San Pedro', 'Lakarin nang 2–5 minuto sa paligid ng plaza. Maglaan ng 35–55 minuto. Tiyakin sa tarangkahan ang bayad o pansamantalang pagsasara.'],
          ['IL Corso', 'Maglaan ng 15–35 minuto sa taxi mula sa daungan at 45–75 minuto sa baybayin. May hiwalay na bayad ang pag-akyat sa parola. Tingnan ang patakaran ng operator at ayusin ang pagbalik bago dumilim.'],
        ],
        tip: 'Gamitin ang nakatalagang sakayan malapit sa plaza para sa biyahe sa IL Corso. Kung aakyat sa parola, gamitin ang opisyal na bilihan ng tiket. Puwedeng mamasyal sa baybayin nang hiwalay.',
        sources: [['Turismo ng Pilipinas · Cebu City', links.city], ['Parola ng IL Corso · pagbisita at tiket', links.lighthouse]],
      },
      {
        label: 'Pamilya', title: 'Museo, akwaryum at pahinga sa loob', plan: '4–6 oras · lumang daungan hanggang SM Seaside complex, kasama ang tanghalian.',
        stops: [
          ['National Museum Cebu', 'Lakarin nang 12–20 minuto mula sa Carbon Market. Maglaan ng 45–75 minuto sa isa o dalawang galeriya sa umaga. Libre ang pangkaraniwang pagpasok. Kailangang magpa-iskedyul ang 20 katao pataas.'],
          ['Cebu Ocean Park', 'Maglaan ng 15–35 minuto sa taxi mula sa museo at 90–150 minuto sa loob. May bayad ang pasok. Tumawag sa parke para tiyakin ang tiket, pagkuha nito at huling oras ng pagpasok.'],
          ['SM Seaside City Cebu', 'Mga 5–15 minuto sa paglipat mula sa parke, gamit ang markadong tawiran kung mayroon at 45–75 minuto para kumain at magpahinga. Hiwalay ang pagpasok sa mall sa mga aktibidad na may bayad.'],
        ],
        tip: 'Tumawag sa akwaryum tungkol sa tiket kapag tiyak ang petsa. Kumain bago pumasok at maglaan ng oras sa pagkuha ng tiket. Paikliin ang oras sa museo kung kasama ang maliliit na bata.',
        sources: [['National Museum Cebu', links.museum], ['National Museum · pagpapareserba ng grupo', links.group], ['Cebu Ocean Park · tiket at pagpasok (+63 32 888 5288)', links.aquariumPhone]],
      },
      {
        label: 'Kabundukan', title: 'Mula Busay hanggang hardin sa Sirao', plan: '4–6 oras kasama ang pagbalik · mula sa sentro, bumiyahe pa-hilagang-kanluran.',
        stops: [
          ['Temple of Leah', 'Maglaan ng 35–70 minuto sa sasakyan mula sa sentro at 30–45 minuto sa mga terasa habang maliwanag. Tiyakin sa lugar ang pagpasok at bayad.'],
          ['TOPS', 'Bumiyahe nang mga 10–20 minuto sa daan ng Busay. Maglaan ng 40–60 minuto para sa tanawin at pahinga. Tingnan ang tuntunin sa pagpasok at ang shuttle ng operator.'],
          ['Sirao Flower Garden', 'Maglaan ng 20–35 minuto paakyat at 35–60 minuto sa hardin. Bago umalis, tiyakin kung aling hardin ang pupuntahan, ang bayad at kung ano ang namumulaklak.'],
        ],
        tip: 'Ayusin sa drayber ang tagpuan, paghihintay at pagbalik bago umalis ng lungsod. May sariling shuttle ang TOPS mula sa IT Park kung doon lang pupunta. Kung makapal ang ulap, unahin ang hardin kung maayos ang kondisyon roon.',
        sources: [['Turismo ng Pilipinas · Cebu City', links.city], ['TOPS · shuttle at pagpasok', links.tops], ['Lalawigan ng Cebu · pangkalahatang gabay sa turismo', links.sirao]],
      },
    ],
  },
  ceb: {
    title: 'Mapa sa Sugbo: Lima ka Ruta Gikan sa Carbon Market',
    meta: 'Mapa ug mga Ruta sa Sugbo | Carbon Market',
    description: 'Pagpili ug lima ka ruta gikan sa Carbon Market. Tan-awa ang lakaw sa karaang Sugbo, bangka pa-Olango, laag sa pamilya ug biyahe sa Busay.',
    intro: 'Himoang timaan sa sentro sa Sugbo ang Carbon Market. Lakawa ang karaang siyudad, dayon balhin sa baybayon sa South Road Properties o paggahin ug tunga sa adlaw para sa pamilya. Lainon ug adlaw ang kalapokan sa Olango ug ang kabukiran sa Busay ug Sirao aron makaplano sumala sa taob ug trapiko.',
    map: 'Mapa sa mga ruta sa Sugbo ug Olango',
    caption: 'Giya sa direksiyon ang hulagway. Ang mga kolor nagtimaan sa mga dapit ug ang mga numero nagpakita sa han-ay sa mga hunonganan.',
    north: '↑ Amihanan',
    channel: 'Estrecho sa Mactan',
    faq: 'Kasagarang pangutana',
    tips: 'Sa dili pa mogikan',
    source: 'Impormasyon sa pagbisita',
    districts: ['Busay ug Sirao', 'Mactan → Olango', 'Sentro sa Sugbo', 'South Road Properties'],
    travelTips: [
      'Sayo sa buntag adto sa utan sa Carbon ug likayi ang agianan sa kargamento. Lahi-lahi ang oras sa mga puwesto. Pagdala ug gagmayng kuwarta nga piso para sa mga tindahan, dyip ug traysikol.',
      'Pagdala ug tubig ug panalipod sa adlaw o ulan. Susiha ang panahon sa Sugbo ug pangutan-a sa pantalan ang kataposang biyahe pauli sa dili pa motabok.',
      'I-save ang mapa, lugar nga tagboan sa pagbalik ug kopya sa dokumento nga mabasa bisan walay internet. Taboni ang abaga ug tuhod sa simbahan ug ayaw ali sa agianan panahon sa Misa.',
    ],
    questions: [
      ['Unsang ruta ang mahimo sa duha ka oras?', 'Pilia ang Carbon Market, basilika ug katedral sa ruta sa kasaysayan. Ibilin ang Casa Gorordo kung mas taas ang oras sa buntag.'],
      ['Mahimo ba kini bisan walay awto?', 'Oo. Lakawa ang karaang siyudad. Pag-taksi o gamita ang ride app paingon sa South Road Properties ug tabok sa gitakdang agianan. Pagsakay ug bangka ug traysikol sa Olango. Para sa tulo ka hunonganan sa bukid, sabot daan ug sakyanan apil sa pagbalik.'],
      ['Kanus-a maayo motan-aw ug langgam sa Olango?', 'Kasagaran mas daghan panahon sa paglalin sa Oktubre–Nobyembre ug Pebrero–Marso. Pangutan-a ang santuwaryo bahin sa angay nga oras ug kahimtang sa taob sa imong petsa.'],
      ['Asa dad-on ang mga bata kon mag-ulan?', 'Adunay sulod nga mga dapit sa museyo, akwaryum ug mall. Kon kusog ang ulan, sakay padulong sa sunod nga dapit kon gikinahanglan. Susiha ang mga lagda sa akwaryum una mopalit.'],
    ],
    routes: [
      {
        label: 'Kasaysayan', title: 'Lakaw sa karaang Sugbo', plan: '2½–3½ ka oras · lakaw sa buntag gikan sa Carbon Market hangtod sa Casa Gorordo.',
        stops: [
          ['Carbon Market', 'Paggahin ug 30–45 minutos sayo sa buntag. Pagsugod sa M. C. Briones Street para sa utan ug meryenda. Libre ang pagsulod sa merkado.'],
          ['Basilica del Santo Niño', 'Lakaw ug 5–10 minutos paingon sa Plaza Sugbo. Paggahin ug 25–40 minutos apil ang duol nga Magellan’s Cross. Lahi ang museyo sa dapit sa pagsimba. Tan-awa ang oras sa Misa.'],
          ['Cebu Metropolitan Cathedral', 'Lakaw ug 5–10 minutos balik sa karaang distrito. Paggahin ug 15–25 minutos sa gawas o sa sulod kon bukas sa publiko tali sa mga Misa.'],
          ['Casa Gorordo Museum', 'Lakaw ug 8–15 minutos paingon sa Parian. Paggahin ug 45–60 minutos sa balay-museyo. Pangutan-a ang RAFI sa oras, bayad ug pagbisita sa grupo.'],
        ],
        tip: 'Unaha ang mga utanon ug iangay ang pagbisita sa simbahan sa oras sa Misa. Mahimong maglakaw nga kamo ra. Pangutan-a ang museyo diretso kon grupo mo.',
        sources: [['Turismo sa Pilipinas · Carbon Market', links.carbon], ['Basilika · oras ug pahibalo', links.basilica], ['RAFI · Casa Gorordo', links.casa]],
      },
      {
        label: 'Kalapokan', title: 'Langgam ug bakhaw sa Olango', plan: 'Tibuok adlaw gikan sa Cebu City · pagreserba ug oras sa duha ka pantalan ug plano sa bangka pauli.',
        stops: [
          ['Santa Rosa Port', 'Gikan sa sentro, paggahin ug 45–90 minutos sa sakyanan paingon sa pantalan sa Mactan ug mga 20–30 minutos sa bangka, gawas sa paghulat. Sa Santa Rosa, paggahin ug 15–30 minutos sa pagkumpirma sa pagbalik ug pagpangita ug traysikol. Palit sa takilya sa pantalan.'],
          ['Olango Wildlife Sanctuary', 'Sakay ug 15–25 minutos paingon sa San Vicente. Paggahin ug 60–90 minutos sa hayag pa para sa lapok nga matabonan sa taob ug pagtan-aw sa langgam. Pangutan-a una ang santuwaryo sa agianan, taob ug bayad.'],
          ['San Vicente Marine Sanctuary', 'Mga 5–15 minutos sa lokal nga sakyanan ug 30–45 minutos sa baybayong bakhaw. Pangutan-a ang tigbantay kon abli ug asa puwedeng mosulod. Kon sirado, balik diretso sa Santa Rosa.'],
        ],
        tip: 'Pasabta ang traysikol nga maghulat o mosundo. Balik sa Santa Rosa sa dili pa ang kataposang kumpirmadong bangka. Pabilin sa gitugot nga dapit ug ayaw duola ang mga langgam.',
        sources: [['Lungsod sa Lapu-Lapu · San Vicente', links.wetlands], ['Olango · taob ug sakyanan', links.birds]],
      },
      {
        label: 'Baybayon', title: 'Karaang pantalan hangtod sa IL Corso', plan: '3–4 ka oras · lakaw sa pantalan, unya sakay paingon sa habagatan sa South Road Properties.',
        stops: [
          ['Plaza Independencia', 'Lakaw ug 12–20 minutos gikan sa Carbon Market. Paggahin ug 20–30 minutos samtang hayag ug pahuway sa landong kon init.'],
          ['Fort San Pedro', 'Lakaw ug 2–5 minutos sa palibot sa plasa. Paggahin ug 35–55 minutos. Kumpirmaha sa ganghaan ang bayad ug kon adunay pagsira tungod sa kalihokan.'],
          ['IL Corso', 'Paggahin ug 15–35 minutos sa taksi gikan sa pantalan ug 45–75 minutos sa baybayon. Lahi ang bayad sa pagsaka sa parola. Susiha ang lagda sa tagdumala ug sabota ang sakyanan pauli sa dili pa mongitngit.'],
        ],
        tip: 'Gamita ang gitakdang sakayanan duol sa plasa. Kon mosaka sa parola, gamita ang bilihan sa tagdumala. Mahimong maglakaw sa baybayon isip laing hunonganan.',
        sources: [['Turismo sa Pilipinas · Cebu City', links.city], ['Parola sa IL Corso · bisita ug tiket', links.lighthouse]],
      },
      {
        label: 'Pamilya', title: 'Museyo, akwaryum ug pahulay sa sulod', plan: '4–6 ka oras · karaang pantalan hangtod sa SM Seaside complex, apil ang paniudto.',
        stops: [
          ['National Museum Cebu', 'Lakaw ug 12–20 minutos gikan sa Carbon Market. Paggahin ug 45–75 minutos sa usa o duha ka galeriya sa buntag. Libre ang kasagarang pagsulod. Ang grupo nga 20 o labaw pa kinahanglan magpa-iskedyul.'],
          ['Cebu Ocean Park', 'Paggahin ug 15–35 minutos sa taksi gikan sa museyo ug 90–150 minutos sa sulod. Adunay bayad. Tawagi ang parke aron masuta ang tiket, pagkuha niini ug kataposang oras sa pagsulod.'],
          ['SM Seaside City Cebu', 'Mga 5–15 minutos sa pagbalhin gikan sa parke, gamit ang gimarkahang tabokanan kon aduna, ug 45–75 minutos para mokaon ug mopahulay. Lahi ang pagsulod sa mall sa mga bayranang kalihokan.'],
        ],
        tip: 'Tawagi ang akwaryum bahin sa tiket kon segurado na ang petsa. Kaon una ug paggahin ug oras sa pagkuha sa tiket. Pamub-i ang pagpuyo sa museyo kon gagmay pa ang mga bata.',
        sources: [['National Museum Cebu', links.museum], ['National Museum · iskedyul sa grupo', links.group], ['Cebu Ocean Park · tiket ug pagsulod (+63 32 888 5288)', links.aquariumPhone]],
      },
      {
        label: 'Kabukiran', title: 'Gikan sa Busay ngadto sa tanaman sa Sirao', plan: '4–6 ka oras apil ang pagbalik · gikan sa sentro, sakay paingon sa amihanang kasadpan.',
        stops: [
          ['Temple of Leah', 'Paggahin ug 35–70 minutos sa awto gikan sa sentro ug 30–45 minutos sa mga terasa samtang hayag. Kumpirmaha sa dapit ang pagsulod ug bayad.'],
          ['TOPS', 'Sakay ug mga 10–20 minutos sa dalan sa Busay. Paggahin ug 40–60 minutos sa talan-awon ug pahulay. Susiha ang pagsulod ug shuttle sa tagdumala.'],
          ['Sirao Flower Garden', 'Paggahin ug 20–35 minutos paingon sa bukid ug 35–60 minutos sa tanaman. Sa dili pa mogikan, kumpirmaha ang tukmang tanaman, bayad ug mga bulak nga namulak.'],
        ],
        tip: 'Sabota ang tagboan, paghulat ug pagpauli sa drayber sa dili pa mogikan sa siyudad. Adunay shuttle ang TOPS gikan sa IT Park kon didto ra ka. Kon baga ang gabon, unaha ang tanaman kon maayo ang kahimtang didto.',
        sources: [['Turismo sa Pilipinas · Cebu City', links.city], ['TOPS · shuttle ug pagsulod', links.tops], ['Probinsiya sa Sugbo · kinatibuk-ang giya sa turismo', links.sirao]],
      },
    ],
  },
};
