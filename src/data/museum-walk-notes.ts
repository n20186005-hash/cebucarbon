import type { Lang } from './content';

type WalkNote = { approach: string; observation: string };

export const museumWalkNotes = {
  national: {
    en: {
      approach: 'From Fort San Pedro, cross Plaza Independencia toward the port side and continue to A. Pigafetta Street. For a ride, give both the street and the name National Museum – Cebu: the old Customs House is a different stop from the provincial museum on M. J. Cuenco Avenue.',
      observation: 'On the public approach, take a straight-on photograph of the former Customs House. Its symmetry makes the port-era building easy to read. Inside, begin with the permanent galleries on the lower level before looking for changing exhibitions upstairs.',
    },
    fil: {
      approach: 'Mula sa Fort San Pedro, tumawid sa Plaza Independencia patungo sa panig ng daungan at dumiretso sa A. Pigafetta Street. Kung sasakay, ibigay ang pangalan ng museo at ng kalsada: iba ang dating gusali ng adwana sa museo ng lalawigan sa M. J. Cuenco Avenue.',
      observation: 'Mula sa pampublikong daanan, kunan nang harapan ang dating gusali ng adwana para makita ang simetriya nito. Sa loob, unahin ang mga permanenteng galeriya sa ibabang palapag bago hanapin ang mga pansamantalang eksibit sa itaas.',
    },
    ceb: {
      approach: 'Gikan sa Fort San Pedro, tabok sa Plaza Independencia paingon sa kilid sa pantalan ug padayon sa A. Pigafetta Street. Kon mosakay, isulti ang ngalan sa museyo ug sa dalan: lahi ang kanhing adwana sa museyo sa probinsiya sa M. J. Cuenco Avenue.',
      observation: 'Gikan sa agianan sa publiko, kuhai og hulagway ang atubangan sa kanhing adwana aron makita ang pagkaparehas sa duha ka kilid. Sa sulod, unaha ang permanenteng mga galeriya sa ubos sa dili pa tan-awon ang mga pasundayag sa taas.',
    },
  },
  casa: {
    en: {
      approach: 'Start at the Heritage of Cebu Monument and walk through Parian to 35 Eduardo Aboitiz Street. Look for the Casa Gorordo sign at the historic house. Use the street number as well as the museum name for a pickup or drop-off.',
      observation: 'Look for the historical marker before going inside. It links the house to the Gorordo family and to its restoration by the Ramon Aboitiz Foundation. From the public sidewalk, frame the stone ground floor and timber upper storey together.',
    },
    fil: {
      approach: 'Mula sa Heritage of Cebu Monument, lakarin ang Parian patungong 35 Eduardo Aboitiz Street. Hanapin ang karatula ng Casa Gorordo sa makasaysayang bahay. Ibigay ang numero ng gusali at pangalan ng museo sa drayber.',
      observation: 'Basahin ang panandang pangkasaysayan bago pumasok. Iniuugnay nito ang bahay sa pamilyang Gorordo at sa pagpapanumbalik ng Ramon Aboitiz Foundation. Mula sa bangketa, isama sa isang kuha ang batong ibabang palapag at kahoy na itaas.',
    },
    ceb: {
      approach: 'Gikan sa Heritage of Cebu Monument, lakaw agi sa Parian padulong sa 35 Eduardo Aboitiz Street. Pangitaa ang karatula sa Casa Gorordo sa karaang balay. Isulti sa drayber ang numero sa bilding ug ang ngalan sa museyo.',
      observation: 'Basaha ang timaan sa kasaysayan sa dili pa mosulod. Gipaila niini ang pamilyang Gorordo ug ang pagpahiuli sa balay sa Ramon Aboitiz Foundation. Gikan sa daplin sa dalan, iapil sa usa ka hulagway ang batong ubos ug ang kahoy nga taas.',
    },
  },
  jesuit: {
    en: {
      approach: 'From the Heritage of Cebu Monument, use Zulueta Street and look for number 26. Ask inside Ho Tong Hardware where to join the guided museum visit. For a taxi, give the storefront name and street number so you can be dropped at the working entrance.',
      observation: 'Once the guide points out the dated plaque, stand where you can see how the upper-floor passage joins the houses. A wide photograph from the visitor route shows the connection between stone and timber. Keep the stockroom and stairway clear.',
    },
    fil: {
      approach: 'Mula sa Heritage of Cebu Monument, dumaan sa Zulueta Street at hanapin ang numero 26. Magtanong sa Ho Tong Hardware kung saan sasama sa gabay. Kung magta-taxi, ibigay ang pangalan ng tindahan at numero ng gusali.',
      observation: 'Pagkatapos ituro ng gabay ang plake, tumingin mula sa puwestong kita ang daanang nagdurugtong sa mga bahay sa itaas. Sa malapad na kuha mula sa daanan ng bisita, makikita ang ugnayan ng bato at kahoy. Huwag harangan ang bodega at hagdan.',
    },
    ceb: {
      approach: 'Gikan sa Heritage of Cebu Monument, agi sa Zulueta Street ug pangitaa ang numero 26. Pangutana sa Ho Tong Hardware asa makig-uban sa giya. Kon mag-taxi, isulti ang ngalan sa tindahan ug ang numero sa bilding.',
      observation: 'Human itudlo sa giya ang plake, tan-awa kon giunsa pagsumpay sa agianan sa taas ang duha ka balay. Sa lapad nga hulagway gikan sa agianan sa bisita, makita ang pagtagbo sa bato ug kahoy. Ayaw babagi ang bodega ug hagdanan.',
    },
  },
  sugbo: {
    en: {
      approach: 'Put Museo Sugbo on M. J. Cuenco Avenue, Barangay Tejero, into your ride app. Walking from Parian, join M. J. Cuenco Avenue and head toward Tejero. Use marked crossings on the avenue and look for the former provincial jail before you stop.',
      observation: 'From the public sidewalk, get the old jail frontage and the museum sign in the same frame. Inside, read the provincial marker before you pick a gallery. The province reopened the museum in 2025, giving the building a new public role.',
    },
    fil: {
      approach: 'Ilagay sa app ang Museo Sugbo sa M. J. Cuenco Avenue, Barangay Tejero. Kung lalakarin mula sa Parian, sundan ang M. J. Cuenco Avenue patungong Tejero. Gumamit ng tawiran at hanapin ang dating bilangguan ng lalawigan.',
      observation: 'Mula sa bangketa, isama sa isang kuha ang harapan ng dating bilangguan at ang karatula ng museo. Sa loob, basahin muna ang pananda ng lalawigan bago pumili ng galeriya. Muling binuksan ng lalawigan ang museo noong 2025.',
    },
    ceb: {
      approach: 'Ibutang sa app ang Museo Sugbo sa M. J. Cuenco Avenue, Barangay Tejero. Kon maglakaw gikan sa Parian, sunda ang M. J. Cuenco Avenue padulong sa Tejero. Tabok sa gitakdang tabokanan ug pangitaa ang kanhing prisohan sa probinsiya.',
      observation: 'Gikan sa daplin sa dalan, iapil sa usa ka hulagway ang atubangan sa kanhing prisohan ug ang karatula sa museyo. Sa sulod, basaha una ang timaan sa probinsiya sa dili pa mopili og galeriya. Gibuksan pag-usab sa probinsiya ang museyo niadtong 2025.',
    },
  },
  usc: {
    en: {
      approach: 'Ask for the USC Downtown Campus on P. del Rosario Street. At the campus entrance, look for the Arthur Dingman Building lobby: it leads to both ground-floor museum wings. Name the Downtown Campus when booking a ride.',
      observation: 'Look up at the four-storey neoclassical building from the public sidewalk before heading inside. If gallery staff allow photography, pick one ceramic vessel or carved santo and include its label in a second frame so you can identify it later.',
    },
    fil: {
      approach: 'Sabihin sa drayber na sa USC Downtown Campus sa P. del Rosario Street ka pupunta. Sa pasukan ng kampus, hanapin ang bulwagan ng Arthur Dingman Building na nagdurugtong sa dalawang bahagi ng museo sa unang palapag.',
      observation: 'Mula sa bangketa, tingalain ang apat na palapag ng gusaling neoklasiko bago pumasok. Kung pinapayagan ang litrato sa galeriya, pumili ng isang sisidlang seramiko o inukit na santo at kunan din ang karatula nito.',
    },
    ceb: {
      approach: 'Isulti sa drayber nga sa USC Downtown Campus sa P. del Rosario Street ka moadto. Sa entrada sa kampus, pangitaa ang lobby sa Arthur Dingman Building nga nagsumpay sa duha ka bahin sa museyo sa ubos nga andana.',
      observation: 'Gikan sa daplin sa dalan, hangad sa upat ka andana sa neoklasikong bilding sa dili pa mosulod. Kon tugotan ang litrato sa galeriya, pagpili og usa ka seramikang sudlanan o kinulit nga santo ug kuhai usab og litrato ang timaan niini.',
    },
  },
  archdiocesan: {
    en: {
      approach: 'If you are already at Cebu Metropolitan Cathedral, look for the former parish house beside it. From Carbon Market, put the museum name into your route and use the cathedral as your last landmark. Ask museum staff where to enter on arrival.',
      observation: 'From a clear stretch of sidewalk, frame the long timber upper storey against the stone below. At the corner, a wider frame can show both sides of the building. For interior photos, ask the gallery staff first.',
    },
    fil: {
      approach: 'Kung nasa Cebu Metropolitan Cathedral ka na, hanapin ang dating bahay-parokya sa tabi nito. Mula sa Carbon Market, gamitin ang pangalan ng museo sa mapa at gawing huling palatandaan ang katedral. Sa pagdating, itanong sa kawani kung saan papasok.',
      observation: 'Mula sa maluwag na bahagi ng bangketa, kunan ang mahabang kahoy na palapag sa ibabaw ng batong ibaba. Sa kanto, subukang isama ang magkabilang harapan sa isang kuha. Magpaalam sa kawani bago kumuha ng litrato sa loob.',
    },
    ceb: {
      approach: 'Kon anaa ka na sa Cebu Metropolitan Cathedral, pangitaa ang kanhing balay sa parokya sa tapad niini. Gikan sa Carbon Market, gamita ang ngalan sa museyo sa mapa ug himoa ang katedral nga kataposang timailhan. Pangutan-a ang kawani asa mosulod inig-abot.',
      observation: 'Gikan sa luag nga bahin sa daplin sa dalan, kuhai og hulagway ang taas nga kahoy nga andana ibabaw sa batong ubos. Sa eskina, sulayi nga maapil ang duha ka kilid sa usa ka hulagway. Pananghid una sa kawani kon maglitrato sa sulod.',
    },
  },
} satisfies Record<string, Record<Lang, WalkNote>>;
