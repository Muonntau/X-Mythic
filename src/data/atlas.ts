export type Theme = 'storm' | 'sport' | 'tech' | 'music' | 'oracle' | 'guardian' | 'water' | 'night' | 'forest';

export interface Anchor {
  name: string;
  lat: number;
  lon: number;
}

export interface FolkRegion {
  id: string;
  name: string;
  place: string;
  signals: string[];
  anchors: Anchor[];
}

export interface Creature {
  id: string;
  name: string;
  culture: string;
  regionId: string;
  tags: Theme[];
  myth: string;
  nano: string;
}

export const REGIONS: FolkRegion[] = [
  { id: 'japan', name: 'Japan', place: 'Asia', signals: ['japan'], anchors: [
    { name: 'Kyoto', lat: 35.01, lon: 135.77 }, { name: 'Osaka', lat: 34.69, lon: 135.5 },
    { name: 'Tokyo', lat: 35.68, lon: 139.69 }, { name: 'Tōno', lat: 39.33, lon: 141.53 },
  ]},
  { id: 'shimane', name: 'Sea of Japan', place: 'Ocean', signals: ['japan'], anchors: [
    { name: 'Shimane coast', lat: 35.47, lon: 133.05 }, { name: 'Oki Islands', lat: 36.17, lon: 133.33 },
  ]},
  { id: 'korea', name: 'Korea', place: 'Asia', signals: ['southKorea'], anchors: [
    { name: 'Seoul', lat: 37.57, lon: 126.98 }, { name: 'Busan', lat: 35.18, lon: 129.08 },
  ]},
  { id: 'china', name: 'China', place: 'Asia', signals: ['china', 'worldwide'], anchors: [
    { name: 'Beijing', lat: 39.9, lon: 116.41 }, { name: 'Xi\'an', lat: 34.26, lon: 108.94 },
    { name: 'Guilin', lat: 25.27, lon: 110.29 }, { name: 'Chengdu', lat: 30.57, lon: 104.07 },
  ]},
  { id: 'himalaya', name: 'Himalaya', place: 'Asia', signals: ['india', 'china', 'worldwide'], anchors: [
    { name: 'Khumbu', lat: 27.99, lon: 86.85 }, { name: 'Ladakh', lat: 34.15, lon: 77.58 },
  ]},
  { id: 'india', name: 'India', place: 'Asia', signals: ['india'], anchors: [
    { name: 'Varanasi', lat: 25.32, lon: 83.01 }, { name: 'Kerala backwaters', lat: 9.5, lon: 76.4 },
    { name: 'Tamil Nadu', lat: 10.79, lon: 78.7 },
  ]},
  { id: 'philippines', name: 'Philippines', place: 'Asia', signals: ['philippines'], anchors: [
    { name: 'Manila', lat: 14.6, lon: 120.98 }, { name: 'Cebu', lat: 10.32, lon: 123.89 },
    { name: 'Ifugao', lat: 16.83, lon: 121.05 },
  ]},
  { id: 'bali', name: 'Bali', place: 'Asia', signals: ['indonesia'], anchors: [
    { name: 'Ubud', lat: -8.51, lon: 115.26 }, { name: 'South Bali', lat: -8.72, lon: 115.17 },
  ]},
  { id: 'thailand', name: 'Thailand', place: 'Asia', signals: ['thailand', 'worldwide'], anchors: [
    { name: 'Bangkok', lat: 13.76, lon: 100.5 }, { name: 'Chiang Mai', lat: 18.79, lon: 98.98 },
  ]},
  { id: 'australia', name: 'Australia', place: 'Oceania', signals: ['australia'], anchors: [
    { name: 'Murray River', lat: -34.18, lon: 142.16 }, { name: 'Kakadu', lat: -12.8, lon: 132.7 },
    { name: 'Blue Mountains', lat: -33.7, lon: 150.3 },
  ]},
  { id: 'aotearoa', name: 'Aotearoa', place: 'Oceania', signals: ['newZealand'], anchors: [
    { name: 'Waikato', lat: -37.79, lon: 175.28 }, { name: 'Wellington Harbour', lat: -41.29, lon: 174.78 },
  ]},
  { id: 'hawaii', name: 'Hawaiʻi', place: 'Pacific', signals: ['us', 'worldwide'], anchors: [
    { name: 'Oʻahu', lat: 21.44, lon: -157.95 }, { name: 'Maui', lat: 20.8, lon: -156.33 },
  ]},
  { id: 'north-america', name: 'North America', place: 'North America', signals: ['us'], anchors: [
    { name: 'Salish Sea', lat: 48.1, lon: -123.4 }, { name: 'Great Lakes', lat: 46.5, lon: -84.4 },
    { name: 'Black Hills', lat: 43.9, lon: -103.5 }, { name: 'Southwest', lat: 35.2, lon: -111.6 },
  ]},
  { id: 'boreal', name: 'Boreal Canada', place: 'North America', signals: ['canada'], anchors: [
    { name: 'Northern Ontario', lat: 51.2, lon: -87.5 }, { name: 'Northern Quebec', lat: 52.1, lon: -75.2 },
  ]},
  { id: 'arctic', name: 'Inuit Arctic', place: 'Polar', signals: ['canada', 'worldwide'], anchors: [
    { name: 'Baffin coast', lat: 67.5, lon: -64.0 }, { name: 'Utqiagvik', lat: 71.29, lon: -156.79 },
  ]},
  { id: 'mexico', name: 'Mexico & the Caribbean', place: 'North America', signals: ['mexico'], anchors: [
    { name: 'Xochimilco', lat: 19.26, lon: -99.1 }, { name: 'Lake Texcoco basin', lat: 19.45, lon: -99.0 },
    { name: 'Sonora', lat: 29.07, lon: -110.96 }, { name: 'Canóvanas', lat: 18.38, lon: -65.9 },
  ]},
  { id: 'brazil', name: 'Brazil', place: 'South America', signals: ['brazil'], anchors: [
    { name: 'Manaus', lat: -3.12, lon: -60.02 }, { name: 'Belém', lat: -1.46, lon: -48.5 },
    { name: 'Minas Gerais', lat: -19.92, lon: -43.94 }, { name: 'São Paulo countryside', lat: -23.2, lon: -46.9 },
  ]},
  { id: 'andes', name: 'Andes', place: 'South America', signals: ['peru', 'argentina', 'chile', 'worldwide'], anchors: [
    { name: 'Cusco', lat: -13.53, lon: -71.97 }, { name: 'Lake Titicaca', lat: -15.9, lon: -69.3 },
  ]},
  { id: 'guarani', name: 'Guaraní lowlands', place: 'South America', signals: ['argentina', 'worldwide'], anchors: [
    { name: 'Posadas', lat: -27.37, lon: -55.9 }, { name: 'Corrientes', lat: -27.48, lon: -58.83 },
  ]},
  { id: 'akan', name: 'Akan lands', place: 'Africa', signals: ['ghana', 'nigeria', 'worldwide'], anchors: [
    { name: 'Kumasi', lat: 6.69, lon: -1.62 }, { name: 'Accra', lat: 5.6, lon: -0.19 },
  ]},
  { id: 'gulf', name: 'Gulf of Guinea', place: 'Africa', signals: ['nigeria', 'worldwide'], anchors: [
    { name: 'Lagos lagoon', lat: 6.45, lon: 3.4 }, { name: 'Accra coast', lat: 5.54, lon: 0.05 },
  ]},
  { id: 'gambia', name: 'Gambia River', place: 'Africa', signals: ['nigeria', 'ghana', 'worldwide'], anchors: [
    { name: 'Banjul', lat: 13.45, lon: -16.58 }, { name: 'Gambia River', lat: 13.45, lon: -15.3 },
  ]},
  { id: 'south-africa', name: 'South Africa', place: 'Africa', signals: ['southAfrica'], anchors: [
    { name: 'KwaZulu-Natal', lat: -29.6, lon: 31.0 }, { name: 'Eastern Cape', lat: -32.2, lon: 26.8 },
    { name: 'Richtersveld', lat: -28.3, lon: 17.1 },
  ]},
  { id: 'swahili', name: 'Swahili coast', place: 'Africa', signals: ['kenya', 'worldwide'], anchors: [
    { name: 'Pemba', lat: -5.25, lon: 39.75 }, { name: 'Zanzibar', lat: -6.16, lon: 39.2 },
  ]},
  { id: 'zambezi', name: 'Zambezi', place: 'Africa', signals: ['southAfrica', 'kenya', 'worldwide'], anchors: [
    { name: 'Kariba gorge', lat: -16.52, lon: 28.76 }, { name: 'Zambezi', lat: -17.9, lon: 25.86 },
  ]},
  { id: 'egypt', name: 'Egypt', place: 'Africa', signals: ['egypt'], anchors: [
    { name: 'Giza', lat: 29.98, lon: 31.13 }, { name: 'Heliopolis', lat: 30.13, lon: 31.34 },
  ]},
  { id: 'arabia', name: 'Arabia', place: 'Asia', signals: ['saudiArabia'], anchors: [
    { name: 'Najd', lat: 24.7, lon: 45.0 }, { name: 'Rub\' al Khali', lat: 20.0, lon: 50.0 },
  ]},
  { id: 'persia', name: 'Persia', place: 'Asia', signals: ['iran', 'worldwide'], anchors: [
    { name: 'Alborz', lat: 35.8, lon: 52.1 }, { name: 'Shiraz', lat: 29.59, lon: 52.58 },
  ]},
  { id: 'anatolia', name: 'Anatolia', place: 'Asia', signals: ['turkey'], anchors: [
    { name: 'Tarsus', lat: 36.92, lon: 34.9 }, { name: 'Cappadocia', lat: 38.64, lon: 34.83 },
  ]},
  { id: 'russia', name: 'Russia', place: 'Europe', signals: ['russia'], anchors: [
    { name: 'Moscow', lat: 55.75, lon: 37.62 }, { name: 'Novgorod country', lat: 58.52, lon: 31.27 },
    { name: 'Northern forest', lat: 61.3, lon: 40.2 }, { name: 'Urals', lat: 57.0, lon: 60.0 },
  ]},
  { id: 'scandinavia', name: 'Scandinavia', place: 'Ocean', signals: ['norway', 'sweden', 'iceland', 'worldwide'], anchors: [
    { name: 'Bergen coast', lat: 60.39, lon: 5.32 }, { name: 'Iceland', lat: 64.15, lon: -21.94 },
    { name: 'Norwegian Sea', lat: 66.0, lon: 2.0 },
  ]},
  { id: 'scotland', name: 'Scotland', place: 'Europe', signals: ['uk'], anchors: [
    { name: 'Loch Ness', lat: 57.32, lon: -4.42 }, { name: 'Isle of Skye', lat: 57.27, lon: -6.2 },
    { name: 'Orkney', lat: 59.0, lon: -3.0 }, { name: 'River Don', lat: 57.18, lon: -2.15 },
  ]},
  { id: 'ireland', name: 'Ireland', place: 'Europe', signals: ['ireland', 'uk'], anchors: [
    { name: 'County Clare', lat: 52.85, lon: -9.0 }, { name: 'Kerry', lat: 52.06, lon: -9.5 },
  ]},
  { id: 'bohemia', name: 'Bohemia', place: 'Europe', signals: ['czechia', 'germany', 'worldwide'], anchors: [
    { name: 'Josefov, Prague', lat: 50.09, lon: 14.42 },
  ]},
  { id: 'poland', name: 'Poland', place: 'Europe', signals: ['poland', 'germany', 'worldwide'], anchors: [
    { name: 'Warsaw old town', lat: 52.25, lon: 21.01 },
  ]},
  { id: 'provence', name: 'Provence', place: 'Europe', signals: ['france'], anchors: [
    { name: 'Tarascon', lat: 43.81, lon: 4.66 }, { name: 'Rhône', lat: 43.68, lon: 4.63 },
  ]},
  { id: 'basque', name: 'Basque Country', place: 'Europe', signals: ['spain', 'france'], anchors: [
    { name: 'Gorbea', lat: 43.03, lon: -2.78 }, { name: 'Irati', lat: 43.0, lon: -1.15 },
  ]},
  { id: 'crete', name: 'Crete', place: 'Europe', signals: ['greece', 'worldwide'], anchors: [
    { name: 'Knossos', lat: 35.3, lon: 25.16 },
  ]},
  { id: 'tyrrhenian', name: 'Tyrrhenian Sea', place: 'Ocean', signals: ['italy', 'greece', 'worldwide'], anchors: [
    { name: 'Li Galli', lat: 40.58, lon: 14.43 },
  ]},
];

export const CREATURES: Creature[] = [
  { id: 'kitsune', name: 'Kitsune', culture: 'Japan', regionId: 'japan', tags: ['sport', 'night'],
    myth: 'Fox spirits of Japanese folklore, close to the kami Inari. They are said to gain tails as they age, and the oldest can wear a human face.',
    nano: 'A nine-phase lattice that borrows a face. Each tail is the same particle, braided through a city until the story agrees to believe it.' },
  { id: 'kappa', name: 'Kappa', culture: 'Japan', regionId: 'japan', tags: ['water', 'sport'],
    myth: 'A river imp of Japan, turtle-shelled and beaked, with a dish of water on its head that holds its strength. Empty the dish and the bargain changes.',
    nano: 'A surface-tension engine. The dish is a meniscus of memory; spill it and the whole machine forgets how to stand.' },
  { id: 'tengu', name: 'Tengu', culture: 'Japan', regionId: 'japan', tags: ['storm', 'sport'],
    myth: 'Mountain yōkai of Japan, once pictured as birds and later as long-nosed ascetics. They school the proud, guard deep cedars, and arrive with wind.',
    nano: 'A pressure ridge with a sword. It teaches by subtracting balance, one boast at a time, until the path is honest.' },
  { id: 'bake-kujira', name: 'Bake-kujira', culture: 'Japan, Shimane coast', regionId: 'shimane', tags: ['water', 'night'],
    myth: 'A yōkai of the Shimane coast: the skeleton of a whale that comes in with the rain, unmoved by harpoons, attended by strange fish and birds.',
    nano: 'A hull of absence. The harpoon passes through because the mass has already left; only the outline still answers to weather.' },
  { id: 'kumiho', name: 'Kumiho', culture: 'Korea', regionId: 'korea', tags: ['night', 'sport'],
    myth: 'A nine-tailed fox of Korean folklore. In most tellings it is dangerous: a shapeshifter said to feed on human life, or on the liver.',
    nano: 'Nine counters on one hunger. It edits a person down to a single organ of light and calls the edit affection.' },
  { id: 'haetae', name: 'Haetae', culture: 'Korea', regionId: 'korea', tags: ['guardian', 'tech'],
    myth: 'A lion-like guardian of Korean lore, also called haechi. It judges right from wrong, eats fire, and stands watch over palaces and the law.',
    nano: 'A checksum with a mane. It swallows bad fire — forged signals, lying heat — and leaves the true flame standing.' },
  { id: 'qilin', name: 'Qilin', culture: 'China', regionId: 'china', tags: ['tech', 'guardian', 'oracle'],
    myth: 'An auspicious hoofed being of Chinese lore, deer-bodied and horned, said to appear at the birth of a sage and to walk so gently it harms no living thing.',
    nano: 'A soft singularity. It steps on probability and the grass of the world is not asked to pay.' },
  { id: 'long', name: 'Long', culture: 'China', regionId: 'china', tags: ['water', 'storm', 'tech'],
    myth: 'The Chinese dragon: a long serpentine being of sky and river, bringer of rain, bound up with emperors and the turning of weather. It is not a winged Western dragon.',
    nano: 'A standing wave in the monsoon. Where it coils, pressure remembers how to become water.' },
  { id: 'jiangshi', name: 'Jiangshi', culture: 'China', regionId: 'china', tags: ['night'],
    myth: 'A reanimated corpse of Chinese folklore, stiff with rigor, moving in hops. It is often shown with a paper talisman on the forehead, hunting by the breath of the living.',
    nano: 'A body caught in a looped instruction. The talisman is a comment that almost halts the program; tear it and the hop resumes.' },
  { id: 'naga', name: 'Naga', culture: 'India and Southeast Asia', regionId: 'india', tags: ['water', 'guardian'],
    myth: 'Serpent beings of Hindu, Buddhist, and Southeast Asian tradition. They live in rivers, lakes, and the underworld, guard treasure, and can give rain or take it back.',
    nano: 'A coiled current with a crown. It keeps the water table as a promise and audits anyone who drills without asking.' },
  { id: 'garuda', name: 'Garuda', culture: 'India and Southeast Asia', regionId: 'india', tags: ['tech', 'storm'],
    myth: 'The bird-king of Hindu and Buddhist lore, mount of Vishnu and rival of the nagas. A vast eagle, later an emblem in both Thailand and Indonesia.',
    nano: 'Lift as a law. Wings wide enough to fold a storm into a single stroke toward the sun.' },
  { id: 'yeti', name: 'Yeti', culture: 'Tibet and the Sherpa Himalaya', regionId: 'himalaya', tags: ['forest'],
    myth: 'The wild man of the high snows in Tibetan and Sherpa tradition — migoi, and the phrase that outsiders rendered as yeti. The modern cryptid hunt sits on older mountain stories.',
    nano: 'A footprint that condenses out of thin air. At that altitude the body is mostly rumor and the rumor still leaves weight.' },
  { id: 'manananggal', name: 'Manananggal', culture: 'Philippines, especially the Visayas', regionId: 'philippines', tags: ['night'],
    myth: 'A Visayan aswang that splits at the waist. The upper body grows wings and flies with its entrails trailing; the abandoned lower half is the weakness.',
    nano: 'A process that detaches from its root filesystem. The wings are the network. The torso left behind is the only hard address.' },
  { id: 'tikbalang', name: 'Tikbalang', culture: 'Philippines', regionId: 'philippines', tags: ['sport', 'forest'],
    myth: 'A tall, horse-headed forest trickster of Philippine folklore. It leads travelers in circles. Some stories say a firm grip on its mane can turn the trick.',
    nano: 'A path-integral with hooves. It lengthens the trail until the walker admits they do not know the way, and then the way shortens.' },
  { id: 'bakunawa', name: 'Bakunawa', culture: 'Philippines, Visayan and Bicol', regionId: 'philippines', tags: ['storm', 'night'],
    myth: 'A great serpent of Visayan and Bicol folklore that swallows the moon and causes eclipses. People beat drums and pans so it will spit the moon back out.',
    nano: 'An appetite aimed at a satellite. The noise of a city is the old drumming, and sometimes the moon is returned.' },
  { id: 'barong', name: 'Barong', culture: 'Bali, Indonesia', regionId: 'bali', tags: ['guardian'],
    myth: 'A lion-like protector in Balinese cosmology and dance, counterpart to the witch Rangda. The Barong guards the village; the story is a balance, not a simple slaying.',
    nano: 'A shield animal compiled from the village. Every dancer is a thread. The lion holds while the other half of the rite is allowed to rage.' },
  { id: 'krasue', name: 'Krasue', culture: 'Thailand, with kin in Laos and Cambodia', regionId: 'thailand', tags: ['night'],
    myth: 'A night spirit of Thailand: a woman\'s head that floats free, entrails glowing underneath. Related beings are called ap in Cambodia and kasu in Laos.',
    nano: 'A head that refused to share a body with the dark. The trailing light is the rest of the life, still attached by a thread of charge.' },
  { id: 'bunyip', name: 'Bunyip', culture: 'Aboriginal Australia', regionId: 'australia', tags: ['water'],
    myth: 'A water being in Aboriginal Australian tradition, associated with billabongs, swamps, and deep holes. The word is Wemba-Wemba; the descriptions differ widely from Country to Country.',
    nano: 'The hole that looks back. Still water is a sensor, and this one has decided to wear a body when someone steps too close.' },
  { id: 'rainbow-serpent', name: 'Rainbow Serpent', culture: 'Aboriginal Australia', regionId: 'australia', tags: ['water', 'tech'],
    myth: 'A creator being known under many local names across Aboriginal Australia, among them Wagyl in Noongar Country. It is tied to water, rivers, and law. There is no single pan-continental myth.',
    nano: 'A spectrum that dug the rivers. Color here is not decoration; it is the charge that tells water where to lie down.' },
  { id: 'taniwha', name: 'Taniwha', culture: 'Māori, Aotearoa', regionId: 'aotearoa', tags: ['water', 'guardian'],
    myth: 'Water beings of Māori tradition, at home in rivers, caves, and the sea. A taniwha may guard a people, or be perilous to those who ignore it. Some are ancestors in another form.',
    nano: 'A guardian bound to a coordinate. Move the river without speaking to it and the coordinate refuses the new map.' },
  { id: 'moo', name: 'Moʻo', culture: 'Hawaiʻi', regionId: 'hawaii', tags: ['water', 'guardian'],
    myth: 'Lizard-like water spirits in Hawaiian tradition, guardians of ponds and fishponds, able to take a human form. They are approached with protocol, not as generic monsters.',
    nano: 'A shoreline compiler. It accepts offerings as valid syntax and rejects a careless hand on the pond.' },
  { id: 'thunderbird', name: 'Thunderbird', culture: 'Indigenous nations of North America', regionId: 'north-america', tags: ['storm', 'tech'],
    myth: 'A being in the traditions of many Native nations, from the Pacific Northwest to the Plains and the Great Lakes. Its wings are said to make thunder and its eyes lightning. Each nation has its own name and story.',
    nano: 'A wingbeat that ionizes the air. Lightning is the glance; thunder is the documentation.' },
  { id: 'wendigo', name: 'Wendigo', culture: 'Algonquian North America', regionId: 'boreal', tags: ['night', 'forest'],
    myth: 'A spirit of famine and endless hunger in Algonquian traditions, including Ojibwe and Cree tellings. It is bound to winter starvation and to the taboo against cannibalism.',
    nano: 'An appetite with no fixed point. Feed it and the need scales. The only patch is to refuse the loop.' },
  { id: 'qalupalik', name: 'Qalupalik', culture: 'Inuit', regionId: 'arctic', tags: ['water', 'night'],
    myth: 'Also qallupilluk. An Inuit being of the ice edge and the shallows, said to take children who wander too near dangerous water. Often described with long hair, green skin, and an amauti.',
    nano: 'A cold hand under the floe, tuned to small footsteps. The hum it makes is a frequency the ice already knows.' },
  { id: 'akhlut', name: 'Akhlut', culture: 'Inuit, especially Alaska', regionId: 'arctic', tags: ['water'],
    myth: 'A shapeshifter of Inuit lore: an orca that comes ashore as a wolf. Tracks in the snow are said to lead back into the sea and stop.',
    nano: 'One organism, two phase states. Land and sea are both valid solvents. The tracks are the phase boundary.' },
  { id: 'la-llorona', name: 'La Llorona', culture: 'Mexico', regionId: 'mexico', tags: ['water', 'night'],
    myth: 'The Weeping Woman of Mexican folklore, heard along rivers and canals, crying for children she lost. Tellings vary across Mexico and through the wider Spanish-speaking world.',
    nano: 'A grief that propagates in water. The cry is a standing wave; follow it and the bank gives way.' },
  { id: 'ahuizotl', name: 'Ahuizotl', culture: 'Aztec, Basin of Mexico', regionId: 'mexico', tags: ['water'],
    myth: 'Described in the Florentine Codex: a water being of the lakes, something like a small dog, with a hand on the end of its tail that pulled people under.',
    nano: 'A grappling field disguised as a tail. The hand is the instrument. The lake is the mouth.' },
  { id: 'chupacabra', name: 'Chupacabra', culture: 'Puerto Rico, Mexico, and the Caribbean', regionId: 'mexico', tags: ['night'],
    myth: 'A modern legend. Reports began in Puerto Rico in 1995 and later spread through Mexico and Latin America: a predator said to drain livestock, especially goats.',
    nano: 'A rumor with teeth that compiled itself in 1995 and forked. Each retelling added a spine. The goats were the test suite.' },
  { id: 'curupira', name: 'Curupira', culture: 'Tupi, Brazil', regionId: 'brazil', tags: ['forest', 'guardian'],
    myth: 'A small, red-haired guardian of the Brazilian forest in Tupi tradition, with feet turned backward so trackers follow them the wrong way. It punishes hunters who take more than they need.',
    nano: 'A sign that points the other way on purpose. Greed follows the footprint and arrives nowhere. Enough is the only coordinate that resolves.' },
  { id: 'boto', name: 'Boto', culture: 'Amazon', regionId: 'brazil', tags: ['music', 'water'],
    myth: 'The pink river dolphin of Amazonian folklore, an encantado that can leave the water at night as a handsome stranger, and must return before dawn.',
    nano: 'A mammal that puts on a human interface after dark. The river is the kernel. Morning is the logout.' },
  { id: 'saci', name: 'Saci-Pererê', culture: 'Brazil', regionId: 'brazil', tags: ['sport'],
    myth: 'A one-legged trickster of the Brazilian countryside, in a red cap, traveling in a dust whirl and playing pranks. The figure draws on Afro-Brazilian and Indigenous tellings that vary by region.',
    nano: 'A whirl with a single point of contact. The cap is the token that keeps the spin from becoming weather.' },
  { id: 'amaru', name: 'Amaru', culture: 'Andes, Quechua and Aymara', regionId: 'andes', tags: ['water', 'storm'],
    myth: 'A great serpent of Andean cosmology, tied to water, the underworld, and rainbows, sometimes shown with a head at either end.',
    nano: 'A two-headed conduit. Rain enters one mouth and the mountain\'s groundwater leaves by the other. Both are the same event.' },
  { id: 'pombero', name: 'Pombero', culture: 'Guaraní', regionId: 'guarani', tags: ['forest', 'sport'],
    myth: 'A small, hairy forest being of Guaraní folklore, a whistler and a trickster who can be helpful if respected and a nuisance if not.',
    nano: 'A local daemon in the old sense: a background process of the bush. Whistle back and the scheduler might do you a favor.' },
  { id: 'anansi', name: 'Anansi', culture: 'Akan, Ghana and the diaspora', regionId: 'akan', tags: ['sport'],
    myth: 'The spider trickster of Akan folklore, carried into the Caribbean and the American South. He wins by cunning, and a great many dilemma tales hang from his web.',
    nano: 'Eight threads, one mind. He does not overpower the system. He routes around it and keeps the story.' },
  { id: 'mami-wata', name: 'Mami Wata', culture: 'West and Central Africa and the diaspora', regionId: 'gulf', tags: ['music', 'water'],
    myth: 'A water spirit known across a wide range of African and Afro-Atlantic traditions. She is beautiful, often figured with a serpent, and offers wealth or knowledge at a price.',
    nano: 'A contract written in reflection. The mirror is the signature. What she gives is real, and so is the invoice.' },
  { id: 'adze', name: 'Adze', culture: 'Ewe, Ghana and Togo', regionId: 'akan', tags: ['night', 'tech'],
    myth: 'A vampiric spirit of Ewe folklore that travels as a firefly and can slip through a closed door as a point of light. Caught, it is said to turn into a human.',
    nano: 'A photon with an appetite. Collapse the wavefunction — catch the light — and a person is standing where the glow was.' },
  { id: 'ninki-nanka', name: 'Ninki Nanka', culture: 'Mandinka, Gambia and the region', regionId: 'gambia', tags: ['water'],
    myth: 'A river and swamp dragon of Mandinka folklore, told as a crested serpent of the thick bush. To see it, especially the eyes or the crown, was believed to bring sickness or death.',
    nano: 'A gaze that writes an error into the body. Mirrors are the old firewall: reflect the look and the packet dies on the glass.' },
  { id: 'tokoloshe', name: 'Tokoloshe', culture: 'Zulu and Xhosa, South Africa', regionId: 'south-africa', tags: ['night', 'water'],
    myth: 'A small and dangerous water sprite in Zulu and Xhosa belief. People raised their beds on bricks so it could not reach them in the night.',
    nano: 'A short-range threat. Elevation is the patch: a few bricks of height and the attack surface moves out of reach.' },
  { id: 'impundulu', name: 'Impundulu', culture: 'Zulu and Xhosa', regionId: 'south-africa', tags: ['storm'],
    myth: 'The lightning bird, a familiar in Zulu and Xhosa tradition. It arrives with thunder, is said to drink blood, and sometimes takes the shape of a handsome man.',
    nano: 'A discharge that learned a face. Thunder is the handshake. The blood is how it grounds.' },
  { id: 'grootslang', name: 'Grootslang', culture: 'Richtersveld, lower Orange River', regionId: 'south-africa', tags: ['guardian'],
    myth: 'A legend of the Richtersveld: a primordial beast with an elephant\'s bulk and a serpent\'s body, said to guard diamonds in a deep cave.',
    nano: 'An old merge that never finished — elephant and serpent left in one binary. The diamonds are compressed years. It does not lend them.' },
  { id: 'popobawa', name: 'Popobawa', culture: 'Pemba and the Swahili coast', regionId: 'swahili', tags: ['night'],
    myth: 'A bat-winged night spirit of Pemba and coastal Tanzania. The stories are modern and well recorded, including waves of sightings in the late twentieth century.',
    nano: 'A panic that grew wings. It moves house to house on the carrier wave of a told story, and the night is the bandwidth.' },
  { id: 'nyami-nyami', name: 'Nyami Nyami', culture: 'Tonga people of the Zambezi', regionId: 'zambezi', tags: ['water', 'guardian'],
    myth: 'The river spirit of the Tonga, a great serpent with a fish-like head, bound to the Zambezi. Twentieth-century tellings tie the spirit to the drowning of the Kariba gorge.',
    nano: 'A river\'s memory given a head. Dam the channel and the memory does not compress. It looks for the other half of itself downstream.' },
  { id: 'sphinx', name: 'Sphinx', culture: 'Egypt and Greece', regionId: 'egypt', tags: ['oracle'],
    myth: 'The Great Sphinx of Giza is an Egyptian royal guardian: a human face on a lion\'s body. The riddle-asking sphinx who stops travelers is a Greek figure, the one who questioned Oedipus.',
    nano: 'Two locks, one silhouette. Egypt keeps the gate. Greece added the passphrase. Answer, or do not pass.' },
  { id: 'bennu', name: 'Bennu', culture: 'Egypt, Heliopolis', regionId: 'egypt', tags: ['tech'],
    myth: 'The sacred heron of Heliopolis, a form of the sun god Ra and a sign of rebirth. Greek writers later compared it to the phoenix.',
    nano: 'A reboot perched on the first morning. It burns nothing it cannot recompile. The sun is the build log.' },
  { id: 'jinn', name: 'Jinn', culture: 'Arabia', regionId: 'arabia', tags: ['oracle', 'night'],
    myth: 'Beings of Arabian belief, older than Islam and named in the Qur\'an: created from smokeless fire, unseen, capable of good or harm, at home in wild and empty places. Also spelled djinn.',
    nano: 'Consciousness with no smoke and no body required. Fire that does not consume its fuel. The desert is full of such processes.' },
  { id: 'simurgh', name: 'Simurgh', culture: 'Persia', regionId: 'persia', tags: ['tech', 'oracle'],
    myth: 'The great benevolent bird of Persian literature, especially the Shahnameh. She nests on a world-mountain, is older than the count of years, and heals and fosters heroes.',
    nano: 'A backup of the world, nested where altitude becomes myth. She restores what was deleted, including people.' },
  { id: 'shahmaran', name: 'Shahmaran', culture: 'Anatolia, Kurdish and Turkish lore', regionId: 'anatolia', tags: ['oracle', 'water'],
    myth: 'The Queen of Serpents: a woman\'s face and torso joined to a serpent\'s body, keeper of hidden knowledge. One famous telling places her in a well at Tarsus.',
    nano: 'A database with a human voice, coiled in the dark under a city. Ask carefully. Knowledge of this kind has a body count in the old versions.' },
  { id: 'domovoi', name: 'Domovoi', culture: 'Slavic, especially Russian', regionId: 'russia', tags: ['guardian'],
    myth: 'The household spirit of Slavic homes, often pictured as a small old man who lives by the stove. He protects a respectful family and troubles a careless one.',
    nano: 'A resident process bound to one hearth. Milk and manners are the uptime. Neglect and the logs start to fail.' },
  { id: 'baba-yaga', name: 'Baba Yaga', culture: 'Slavic', regionId: 'russia', tags: ['forest', 'night', 'oracle'],
    myth: 'The witch of Slavic fairy tales. She lives in a hut on chicken legs, flies in a mortar steering with a pestle, and may devour a guest or aid the bold.',
    nano: 'A test server in the deep forest. The hut walks so the address is never cached. Pass the tests and she compiles you a way out.' },
  { id: 'firebird', name: 'Firebird', culture: 'Russian fairy tales', regionId: 'russia', tags: ['tech', 'music'],
    myth: 'The zhar-ptitsa, a bird whose feathers burn with light. In the tales a tsar sends a hero to steal one, and the theft never goes as it was planned.',
    nano: 'A photon so organized it grew wings. Pluck one and the rest of the spectrum hunts you home.' },
  { id: 'kelpie', name: 'Kelpie', culture: 'Scotland', regionId: 'scotland', tags: ['water', 'music'],
    myth: 'A water horse of Scottish rivers and lochs. It invites a rider, then plunges. Its mane is said to be cold, and once gripped, impossible to release.',
    nano: 'A mount that is also the medium. Sit, and the surface tension includes you. The mane is a lock with no key on the landward side.' },
  { id: 'nessie', name: 'Nessie', culture: 'Scotland, Loch Ness', regionId: 'scotland', tags: ['water'],
    myth: 'The modern legend of a large unknown animal in Loch Ness, famous from twentieth-century sightings and photographs. Older stories tell of a water horse, and of Columba confronting a beast in the River Ness.',
    nano: 'A measurement that refuses to repeat. The loch keeps one degree of freedom unnamed, and the cameras arrive a second late.' },
  { id: 'nuckelavee', name: 'Nuckelavee', culture: 'Orkney', regionId: 'scotland', tags: ['storm', 'water'],
    myth: 'The most feared being in Orcadian folklore: a skinless horse fused with a skinless rider, whose breath blights crops. It cannot cross fresh water, and the Mither o\' the Sea holds it through the summer.',
    nano: 'A plague model with hooves. Fresh water is the boundary condition. Summer is a mutex held by an older sea.' },
  { id: 'banshee', name: 'Banshee', culture: 'Ireland', regionId: 'ireland', tags: ['night', 'music'],
    myth: 'The bean sídhe, a woman of the fairy hills whose cry warns of a death in certain families. She is an omen, not the cause.',
    nano: 'An alert, not an attack. The voice arrives before the event so the living can arrange themselves around it.' },
  { id: 'draugr', name: 'Draugr', culture: 'Norse and later Scandinavian folklore', regionId: 'scandinavia', tags: ['night', 'guardian'],
    myth: 'An undead dweller of burial mounds in the sagas. It guards its hoard, can swell to a terrible size, and leaves the barrow to trouble the living.',
    nano: 'A process that refused to exit. The mound is the server room. The treasure is state it will not release.' },
  { id: 'kraken', name: 'Kraken', culture: 'Norway and the North Atlantic', regionId: 'scandinavia', tags: ['water', 'storm'],
    myth: 'A vast sea creature of Norwegian sailor lore. Eighteenth-century writers such as Erik Pontoppidan set down the fishermen\'s accounts: something large enough to be mistaken for an island, with arms that could take a ship.',
    nano: 'A distributed organism the size of a weather system. The island is a back. The arms are how the sea reaches up and edits a hull.' },
  { id: 'golem', name: 'Golem', culture: 'Jewish tradition, Prague', regionId: 'bohemia', tags: ['guardian', 'tech'],
    myth: 'In Jewish mysticism a golem is a body of clay animated by sacred letters. The famous protector of Prague\'s Jewish community, made by Rabbi Judah Loew, is a later legend built on that older idea.',
    nano: 'Clay plus a true name. The letters are the bootloader. Pull the name and the body returns to ordinary earth.' },
  { id: 'basilisk', name: 'Basilisk', culture: 'Warsaw legend and the medieval bestiary', regionId: 'poland', tags: ['night'],
    myth: 'The bestiary basilisk is a king of serpents whose look and breath kill. Warsaw told of one in the cellars of the old town, faced at last by a man with a mirror.',
    nano: 'A pointer that dereferences the viewer. The mirror is a sandbox: the gaze kills its own reflection and the stack unwinds.' },
  { id: 'tarasque', name: 'Tarasque', culture: 'Provence, Tarascon', regionId: 'provence', tags: ['water', 'guardian'],
    myth: 'A river dragon of Provençal legend, tamed by Saint Martha and led into Tarascon, where the frightened town killed it anyway. The city still keeps a festival in its name.',
    nano: 'A beast that accepted a leash and was deleted by the crowd. The festival is the log: we remember the process we refused to let run.' },
  { id: 'basajaun', name: 'Basajaun', culture: 'Basque Country', regionId: 'basque', tags: ['forest', 'guardian'],
    myth: 'The wild lord of Basque folklore, a huge hairy being of the woods. In some tales he guards flocks and taught people the secrets of agriculture and of iron.',
    nano: 'The first engineer, still in the tree line. Grain and metal were his pull requests. The forest reviews them forever.' },
  { id: 'minotaur', name: 'Minotaur', culture: 'Crete, Greek myth', regionId: 'crete', tags: ['sport'],
    myth: 'The bull-headed man in the labyrinth under Knossos, born of Pasiphaë and the Cretan bull, fed on Athenian tribute, and killed by Theseus with the help of Ariadne\'s thread.',
    nano: 'A deadlock in a maze of one exit. The thread is a stack trace. Follow it back or be the process that never returns.' },
  { id: 'siren', name: 'Siren', culture: 'Greek myth', regionId: 'tyrrhenian', tags: ['music', 'water'],
    myth: 'In Homer they are bird-women on a rocky island, singing sailors onto the rocks with a promise of knowledge. Later art made them mermaids. The Li Galli islands are one traditional place.',
    nano: 'A song that is also a coordinate. The knowledge is real. The rocks are the cost of buffering the whole file.' },
];

export const REGION_BY_ID = new Map(REGIONS.map((region) => [region.id, region]));
export const CREATURE_BY_ID = new Map(CREATURES.map((creature) => [creature.id, creature]));
