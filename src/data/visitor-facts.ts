import type { Lang } from './content';

type LocalizedText = Record<Lang, string>;
type Question = readonly [string, string];
export type VisitorFacts = {
  operator: string;
  source: string;
  phone?: string;
  type: LocalizedText;
  hours?: LocalizedText;
  admission?: LocalizedText;
  tips: LocalizedText;
  nearbyStay: LocalizedText;
  questions: Record<Lang, readonly Question[]>;
};

export const visitorFacts = {
  national: {
    operator: 'National Museum of the Philippines',
    source: 'https://reservation.nationalmuseum.gov.ph/reservation/book/region-museum',
    phone: '0919 077 9877',
    type: { en: 'National museum in the former Cebu Customs House', fil: 'Pambansang museo sa dating adwana ng Cebu', ceb: 'Nasudnong museyo sa kanhing adwana sa Sugbo' },
    hours: { en: 'Daily, 9 am–6 pm', fil: 'Araw-araw, 9:00 ng umaga–6:00 ng gabi', ceb: 'Adlaw-adlaw, alas 9 sa buntag–alas 6 sa gabii' },
    admission: { en: 'Free admission', fil: 'Libre ang pagpasok', ceb: 'Libre ang pagsulod' },
    tips: {
      en: 'Keep an ID accessible for registration. Start downstairs with the permanent galleries, then go upstairs for rotating exhibits.',
      fil: 'Ihanda ang ID para sa pagpaparehistro. Unahin ang permanenteng galeriya sa ibaba, saka tingnan ang mga eksibit sa itaas.',
      ceb: 'Andama ang ID alang sa pagparehistro. Unaha ang permanenteng mga galeriya sa ubos, dayon tan-awa ang mga pasundayag sa taas.',
    },
    nearbyStay: {
      en: 'Choose downtown near Plaza Independencia if you want to reach the museum, Fort San Pedro and the waterfront on foot.',
      fil: 'Pumili ng matutuluyan sa bayan malapit sa Plaza Independencia para malakad ang museo, Fort San Pedro at baybayin.',
      ceb: 'Pilia ang kapuy-an sa downtown duol sa Plaza Independencia aron malakaw ang museyo, Fort San Pedro ug ang daplin sa dagat.',
    },
    questions: {
      en: [['Should I carry an ID?', 'Bring a valid ID for entry registration. In a group, have the representative keep their ID handy.'], ['Is there anything to see after the permanent galleries?', 'Go upstairs to see the changing exhibitions. Ask staff what is on display after registering.']],
      fil: [['Dapat bang magdala ng ID?', 'Magdala ng balidong ID para sa pagpaparehistro. Sa grupo, ihanda ang ID ng kinatawan.'], ['Ano ang kasunod ng mga permanenteng galeriya?', 'Umakyat para sa mga nagbabagong eksibit. Itanong sa kawani kung ano ang kasalukuyang nakadispley pagkatapos magparehistro.']],
      ceb: [['Kinahanglan bang magdala og ID?', 'Pagdala og balidong ID alang sa pagparehistro. Kon grupo, ipaandam ang ID sa representante.'], ['Unsa may makita pagkahuman sa permanenteng mga galeriya?', 'Saka sa taas alang sa nag-ilis nga mga pasundayag. Pangutan-a ang kawani unsay gipakita human magparehistro.']],
    },
  },
  casa: {
    operator: 'Ramon Aboitiz Foundation Inc. (RAFI)',
    source: 'https://www.casagorordomuseum.org/',
    phone: '+63 995 911 7603',
    type: { en: 'Historic house museum in Parian', fil: 'Museong bahay-pamana sa Parian', ceb: 'Museyo sa karaang balay sa Parian' },
    hours: { en: 'Monday–Saturday, 9 am–5 pm', fil: 'Lunes–Sabado, 9:00 ng umaga–5:00 ng hapon', ceb: 'Lunes–Sabado, alas 9 sa buntag–alas 5 sa hapon' },
    admission: { en: 'Call the museum for ticket rates and group visits.', fil: 'Tawagan ang museo para sa presyo ng tiket at pagbisita ng grupo.', ceb: 'Tawagi ang museyo alang sa presyo sa tiket ug pagbisita sa grupo.' },
    tips: {
      en: 'Start with the guide. Look up at the tiled roof, then compare the stone base with the timber upper level before focusing on the family rooms.',
      fil: 'Magsimula kasama ang gabay. Tingnan ang bubong na tisa at ihambing ang batong ibaba sa kahoy na itaas bago suriin ang mga silid ng pamilya.',
      ceb: 'Sugod uban sa giya. Tan-awa ang atop nga tisa ug itandi ang batong ubos sa kahoy nga taas sa dili pa tan-awon ang mga lawak sa pamilya.',
    },
    nearbyStay: {
      en: 'Stay near Parian for an old-town itinerary that pairs the house with the Heritage of Cebu Monument and the 1730 Jesuit House.',
      fil: 'Humanap ng matutuluyan malapit sa Parian para mapagsama ang Casa Gorordo, Heritage of Cebu Monument at 1730 Jesuit House.',
      ceb: 'Pangitag kapuy-an duol sa Parian aron mahiusa ang Casa Gorordo, Heritage of Cebu Monument ug 1730 Jesuit House sa imong lakaw.',
    },
    questions: {
      en: [['What should I look for on the exterior?', 'Find the tiled roof and compare the masonry base with the wooden living level above it.'], ['Where can we take a break before the next stop?', 'The museum lists a coffee shop and a shop on site. Use the break before walking farther into Parian.']],
      fil: [['Ano ang magandang pansinin sa labas?', 'Tingnan ang bubong na tisa at ihambing ang batong ibaba sa kahoy na palapag ng tirahan.'], ['Saan kami maaaring magpahinga bago ang susunod na pasyalan?', 'May kapihan at tindahan sa museo. Magpahinga roon bago magpatuloy sa Parian.']],
      ceb: [['Unsay angay tan-awon sa gawas?', 'Tan-awa ang atop nga tisa ug itandi ang batong ubos sa kahoy nga andana nga gipuy-an sa pamilya.'], ['Asa mi makapahulay sa dili pa ang sunod nga hunonganan?', 'Adunay kapihan ug tindahan sa museyo. Pahulay didto sa dili pa magpadayon sa Parian.']],
    },
  },
  jesuit: {
    operator: '1730 Jesuit House Museum / Museo Parian sa Sugbo',
    source: 'https://www.visitmuseums.ph/listings/the-1730-jesuit-house-museum',
    phone: '(032) 238 6033',
    type: { en: 'Historic house and archaeology museum', fil: 'Museong bahay-pamana at arkeolohiya', ceb: 'Museyo sa karaang balay ug arkeolohiya' },
    hours: { en: 'Monday–Saturday, 8 am–4 pm', fil: 'Lunes–Sabado, 8:00 ng umaga–4:00 ng hapon', ceb: 'Lunes–Sabado, alas 8 sa buntag–alas 4 sa hapon' },
    admission: { en: 'Paid entry includes a guided tour.', fil: 'Kasama sa bayad sa pagpasok ang paglilibot na may gabay.', ceb: 'Apil sa bayad sa pagsulod ang pagsuroy uban sa giya.' },
    tips: {
      en: 'Wait for the guide before leaving the hardware shop’s visitor area. Keep delivery aisles clear and give people room on the wooden stairs.',
      fil: 'Hintayin ang gabay bago umalis sa lugar ng mga bisita sa tindahan ng hardware. Panatilihing maluwag ang daanan ng kargamento at ang hagdang kahoy.',
      ceb: 'Hulata ang giya sa dili pa mobiya sa dapit sa bisita sa tindahan sa hardware. Ayaw babagi ang agianan sa kargamento ug ang kahoy nga hagdanan.',
    },
    nearbyStay: {
      en: 'A downtown stay is convenient if your next stops are Casa Gorordo and the Heritage of Cebu Monument. Keep the warehouse’s street number saved for the walk.',
      fil: 'Maginhawang tumuloy sa bayan kung susunod ang Casa Gorordo at Heritage of Cebu Monument. Itala ang numero ng bodega bago maglakad.',
      ceb: 'Sayon mopuyo sa downtown kon sunod nimo ang Casa Gorordo ug Heritage of Cebu Monument. I-save ang numero sa bodega sa dili pa maglakaw.',
    },
    questions: {
      en: [['Does the entrance fee cover the guide?', 'Yes. The museum listing includes the guided house tour in the entrance fee.'], ['Can I avoid the stairs?', 'The upper rooms and connecting passage involve wooden stairs. Call the museum to arrange a visit focused on the lower level if stairs are difficult.']],
      fil: [['Kasama na ba ang gabay sa tiket?', 'Oo. Kasama sa bayad sa pagpasok ang paglilibot sa bahay na may gabay.'], ['Puwede bang iwasan ang hagdan?', 'May hagdang kahoy papunta sa mga silid at daanan sa itaas. Tawagan ang museo para sa pagbisitang nakatuon sa ibabang palapag.']],
      ceb: [['Apil na ba ang giya sa tiket?', 'Oo. Apil sa bayad sa pagsulod ang pagsuroy sa balay uban sa giya.'], ['Mahimo bang likayan ang hagdanan?', 'Adunay kahoy nga hagdanan paingon sa mga lawak ug agianan sa taas. Tawagi ang museyo aron sa ubos nga bahin magpokus ang imong pagbisita.']],
    },
  },
  sugbo: {
    operator: 'Cebu Provincial Government',
    source: 'https://www.visitmuseums.ph/listings/museo-sugbo',
    phone: '(032) 239 5626',
    type: { en: 'Provincial history museum in a former jail', fil: 'Museo ng kasaysayan ng lalawigan sa dating bilangguan', ceb: 'Museyo sa kasaysayan sa probinsiya sa kanhing prisohan' },
    tips: {
      en: 'Start with the provincial marker. Look for the transition from the old jail into the galleries and ask staff which heritage rooms are open on the day.',
      fil: 'Magsimula sa pananda ng lalawigan. Pansinin ang pagbabago mula sa dating bilangguan patungo sa mga galeriya at itanong sa kawani kung aling silid ang bukas.',
      ceb: 'Sugod sa timaan sa probinsiya. Timan-i ang kausaban gikan sa kanhing prisohan ngadto sa mga galeriya ug pangutan-a ang kawani kon unsang lawak ang bukas.',
    },
    nearbyStay: {
      en: 'Stay downtown if you are pairing Tejero with Parian. For this stop, plan the ride or walk along M. J. Cuenco Avenue before leaving the hotel.',
      fil: 'Tumuloy sa bayan kung pagsasamahin ang Tejero at Parian. Planuhin ang sakay o lakad sa M. J. Cuenco Avenue bago umalis sa tuluyan.',
      ceb: 'Puyo sa downtown kon imong ipauban ang Tejero ug Parian. Planoha daan ang pagsakay o paglakat sa M. J. Cuenco Avenue.',
    },
    questions: {
      en: [['Can I bring someone who uses a wheelchair?', 'The museum directory marks the site wheelchair accessible. Call the desk and ask which heritage rooms you can reach without stairs.'], ['Is there parking at the museum?', 'The museum directory lists parking. Ask the desk where to enter from M. J. Cuenco Avenue before you drive.']],
      fil: [['Maaari bang magsama ng gumagamit ng wheelchair?', 'Nakalista ang museo bilang naaabot ng wheelchair. Tawagan ang tanggapan para sa mga silid na mararating nang walang hagdan.'], ['May paradahan ba sa museo?', 'May paradahang nakalista para sa museo. Itanong muna kung saan papasok mula sa M. J. Cuenco Avenue.']],
      ceb: [['Mahimo bang mag-uban og mogamit og wheelchair?', 'Gilista ang museyo nga maagian sa wheelchair. Tawagi ang buhatan ug pangutan-a kon unsang mga lawak ang maabot nga walay hagdanan.'], ['Aduna bay paradahan sa museyo?', 'Gilista sa direktoryo nga adunay paradahan. Pangutan-a daan ang buhatan asa mosulod gikan sa M. J. Cuenco Avenue.']],
    },
  },
  usc: {
    operator: 'University of San Carlos',
    source: 'https://www.visitmuseums.ph/listings/university-of-san-carlos-museum',
    phone: '(032) 253 1000 ext. 571',
    type: { en: 'University museum of Cebuano and Visayan heritage', fil: 'Museo ng unibersidad para sa pamanang Cebuano at Bisaya', ceb: 'Museyo sa unibersidad bahin sa panulundong Sugboanon ug Bisaya' },
    hours: {
      en: 'Monday–Friday, 9 am–noon and 1:30–5 pm; Saturday, 9 am–noon.',
      fil: 'Lunes–Biyernes, 9:00 ng umaga–tanghali at 1:30–5:00 ng hapon; Sabado, 9:00 ng umaga–tanghali.',
      ceb: 'Lunes–Biyernes, alas 9 sa buntag–udto ug alas 1:30–5 sa hapon; Sabado, alas 9 sa buntag–udto.',
    },
    tips: {
      en: 'Plan the galleries around the midday break. Ask at the Dingman Building lobby which wing is open first and return to the lobby to reach the other side.',
      fil: 'Iayon ang pagbisita sa pahinga sa tanghali. Itanong sa bulwagan ng Dingman Building kung aling bahagi ang unang bukas at bumalik doon para makatawid sa kabila.',
      ceb: 'Iplano ang pagbisita palibot sa pahulay sa udto. Pangutana sa lobby sa Dingman Building unsang bahin ang una nga abli ug balik didto aron makabalhin sa pikas.',
    },
    nearbyStay: {
      en: 'Base yourself downtown around P. del Rosario Street if you want to visit the campus museum as part of a heritage walk.',
      fil: 'Tumuloy sa bayan malapit sa P. del Rosario Street kung isasama ang museo ng kampus sa lakad sa mga pamanang lugar.',
      ceb: 'Pilia ang downtown duol sa P. del Rosario Street kon iapil nimo ang museyo sa kampus sa paglakat sa mga dapit sa panulundon.',
    },
    questions: {
      en: [['Can I visit during my lunch break?', 'The published weekday schedule has a break from noon until 1:30 pm. Go in the morning or after the afternoon reopening.'], ['What about Saturday afternoon?', 'Plan a morning visit. The directory lists Saturday hours from 9 am to noon.']],
      fil: [['Puwede bang pumunta sa oras ng tanghalian?', 'May pahinga mula tanghali hanggang 1:30 ng hapon tuwing karaniwang araw. Pumunta sa umaga o pagkabukas muli sa hapon.'], ['Puwede bang pumunta sa Sabado ng hapon?', 'Sa umaga pumunta. Ang nakalistang oras sa Sabado ay 9:00 ng umaga hanggang tanghali.']],
      ceb: [['Mahimo bang mobisita sa oras sa paniudto?', 'Adunay pahulay gikan sa udto hangtod alas 1:30 sa hapon sa mga adlaw sa semana. Adto sa buntag o sa pag-abli pag-usab sa hapon.'], ['Mahimo bang moadto Sabado sa hapon?', 'Adto sa buntag. Ang nakalistang oras sa Sabado kay alas 9 sa buntag hangtod udto.']],
    },
  },
  archdiocesan: {
    operator: 'Archdiocesan Museum of Cebu, Inc.',
    source: 'https://thearchdioceseofcebu.com/commission/archdiocesan-museum-of-cebu/',
    phone: '(032) 341 3173',
    type: { en: 'Church heritage museum in a former parish house', fil: 'Museo ng pamanang pansimbahan sa dating bahay-parokya', ceb: 'Museyo sa panulundong simbahanon sa kanhing balay sa parokya' },
    tips: {
      en: 'Give the museum and the cathedral separate time. For a gallery visit, use the commission’s number to arrange entry before leaving your accommodation.',
      fil: 'Maglaan ng magkahiwalay na oras para sa museo at katedral. Kung nais pumasok sa mga galeriya, tawagan ang komisyon bago umalis sa tuluyan.',
      ceb: 'Paggahin og lahi nga oras alang sa museyo ug katedral. Alang sa pagsulod sa mga galeriya, tawagi ang komisyon sa dili pa mobiya sa kapuy-an.',
    },
    nearbyStay: {
      en: 'A downtown stay close to the cathedral makes it easier to separate the museum and church visits, with Parian and the port on the same itinerary.',
      fil: 'Tumuloy sa bayan malapit sa katedral para madaling ihiwalay ang oras ng museo at simbahan at maisama ang Parian at daungan.',
      ceb: 'Puyo sa downtown duol sa katedral aron sayon ang lahi nga pagbisita sa museyo ug simbahan ug maapil ang Parian ug pantalan.',
    },
    questions: {
      en: [['What number should I call for the galleries?', 'Call the Archdiocese’s cultural heritage commission on (032) 341 3173 and ask about gallery access, admission and the visitor door.'], ['Where can I go next on foot?', 'Walk to the nearby cathedral first, or continue toward Plaza Independencia for an outdoor stop in the port district.']],
      fil: [['Anong numero ang tatawagan para sa mga galeriya?', 'Tawagan ang komisyon ng arkidiyosesis sa (032) 341 3173 para sa pagpasok, bayad at pintuan para sa mga bisita.'], ['Saan maaaring maglakad pagkatapos?', 'Unahin ang kalapit na katedral o magpatuloy sa Plaza Independencia para sa pasyal sa labas malapit sa daungan.']],
      ceb: [['Unsang numero ang tawagan alang sa mga galeriya?', 'Tawagi ang komisyon sa arkidiyosesis sa (032) 341 3173 ug pangutan-a ang pagsulod, bayad ug pultahan sa bisita.'], ['Asa ang sunod nga malakaw?', 'Adto una sa duol nga katedral o padayon sa Plaza Independencia alang sa paghunong sa gawas sa distrito sa pantalan.']],
    },
  },
  ocean: {
    operator: 'Cebu Ocean Park',
    source: 'https://www.cebuoceanpark.com/tickets-and-hours/',
    type: { en: 'Aquarium and marine-life attraction', fil: 'Akwaryum at pasyalan tungkol sa buhay-dagat', ceb: 'Akwaryum ug pasyalan bahin sa kinabuhi sa dagat' },
    hours: { en: 'Daily, 10 am–6 pm; ticket sales end at 5 pm.', fil: 'Araw-araw, 10:00 ng umaga–6:00 ng gabi. Hanggang 5:00 ng hapon ang bentahan ng tiket.', ceb: 'Adlaw-adlaw, alas 10 sa buntag–alas 6 sa gabii. Hangtod alas 5 sa hapon ang baligya sa tiket.' },
    admission: {
      en: 'The park lists online promo tickets at ₱750 on non-holiday weekdays and ₱900 on weekends and holidays.',
      fil: 'Ang promo sa internet ay ₱750 sa karaniwang araw na hindi pista opisyal at ₱900 sa katapusan ng linggo at pista opisyal.',
      ceb: 'Ang promo sa internet kay ₱750 sa mga adlaw sa semana nga dili holiday ug ₱900 sa kataposan sa semana ug mga holiday.',
    },
    tips: {
      en: 'Redeem online tickets at the ticket booth. Leave time for the viewing tunnel and the large tank, and finish the visit before leaving because the park has no re-entry.',
      fil: 'Ipalit sa takilya ang tiket na binili sa internet. Maglaan ng oras sa tunel at malaking tangke at tapusin ang pasyal bago lumabas dahil hindi maaaring bumalik gamit ang parehong tiket.',
      ceb: 'Ipakita sa takilya ang reserbasyon aron makuha ang tiket. Paggahin og oras sa tunel ug dakong tangke ug humanon ang pagsuroy sa dili pa mogawas kay bawal ang pagsulod pag-usab.',
    },
    nearbyStay: {
      en: 'Pick accommodation with a straightforward ride to South Road Properties if the aquarium is your main stop. Allow a separate ride when pairing it with downtown heritage sites.',
      fil: 'Pumili ng tuluyang madaling sakyan patungong South Road Properties kung pangunahing pasyalan ang akwaryum. Maglaan ng hiwalay na sakay kung isasama ang mga pamanang lugar sa bayan.',
      ceb: 'Pilia ang kapuy-an nga sayon sakyan paingon sa South Road Properties kon ang akwaryum ang imong pangunang hunonganan. Planoha ang lahi nga sakay kon iapil ang mga dapit sa panulundon sa downtown.',
    },
    questions: {
      en: [['Do online tickets get me straight through the entrance?', 'Go to the ticket booth to redeem your online booking before entry.'], ['Can I step out to the mall and return?', 'The park does not allow re-entry. Finish the exhibits before leaving for the mall.']],
      fil: [['Diretso ba sa pasukan kung sa internet bumili ng tiket?', 'Dumaan muna sa takilya para ipalit ang iyong reserbasyon bago pumasok.'], ['Puwede bang lumabas papuntang mall at bumalik?', 'Hindi pinapayagan ang muling pagpasok. Tapusin muna ang mga eksibit bago lumabas papuntang mall.']],
      ceb: [['Diretso ba sa entrada kon sa internet gipalit ang tiket?', 'Ipakita ang reserbasyon sa takilya aron makuha ang tiket sa dili pa mosulod.'], ['Mahimo bang mogawas sa mall ug mobalik?', 'Dili tugotan ang pagsulod pag-usab. Humana una ang mga pasundayag sa dili pa mogawas paingon sa mall.']],
    },
  },
} satisfies Record<string, VisitorFacts>;

export const visitorLabels = {
  en: { city: 'Cebu City · Philippines', type: 'Attraction type', operator: 'Managed by', hours: 'Opening hours', admission: 'Admission', contact: 'Visitor contact', source: 'Visitor information', tips: 'Before you go', stay: 'Where to stay', reviews: 'Ratings and reviews on Google Maps' },
  fil: { city: 'Lungsod ng Cebu · Pilipinas', type: 'Uri ng pasyalan', operator: 'Namamahala', hours: 'Oras ng pagbubukas', admission: 'Bayad sa pagpasok', contact: 'Makipag-ugnayan', source: 'Impormasyon para sa bisita', tips: 'Bago pumunta', stay: 'Saan tutuloy', reviews: 'Mga marka at pagsusuri sa Google Maps' },
  ceb: { city: 'Dakbayan sa Sugbo · Pilipinas', type: 'Matang sa pasyalan', operator: 'Nagdumala', hours: 'Oras sa pag-abli', admission: 'Bayad sa pagsulod', contact: 'Kontak alang sa mga bisita', source: 'Impormasyon sa pagbisita', tips: 'Sa dili pa moadto', stay: 'Asa mopuyo', reviews: 'Mga marka ug pagsusi sa Google Maps' },
} satisfies Record<Lang, Record<string, string>>;
