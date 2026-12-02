import { apumiesPriceSummary } from "@/lib/pricing";
import { serviceCategoryContentById } from "@/lib/service-categories";

export type ServiceSlug =
  | "pesukone-kuljetus"
  | "sohvan-kuljetus"
  | "sangyn-kuljetus"
  | "apuvalinekuljetus"
  | "kierratys"
  | "muutot";

export type ServiceContent = {
  slug: ServiceSlug;
  navLabel: string;
  title: string;
  description: string;
  valueProposition: string;
  includes: string[];
  pricingTitle: string;
  pricingDescription: string;
  metadataTitle: string;
  metadataDescription: string;
  keywords: string[];
  calculatorCategory: "kappaletavara" | "projekti";
  heroBackgroundImage?: string;
  seasonBanner?: string;
};

export const services: Record<ServiceSlug, ServiceContent> = {
  "pesukone-kuljetus": {
    slug: "pesukone-kuljetus",
    navLabel: "Pesukoneen kuljetus",
    title: "Pesukoneen kuljetus",
    description: "Pesukoneen nouto ja kuljetus turvallisesti uuteen osoitteeseen.",
    valueProposition:
      "Hoidamme pesukoneen siirron nopeasti ilman, että sinun tarvitsee järjestää kuljetuskalustoa.",
    includes: [
      "Nouto myyjältä tai vanhasta kodista",
      "Kuljetus huolellisella käsittelyllä",
      "Toimitus kotiin tai varastoon",
      "Tarvittaessa vanhan laitteen kierrätys",
    ],
    pricingTitle: "Pesukonekuljetuksen hinnoittelu",
    pricingDescription:
      serviceCategoryContentById.kappaletavara.cardDescription,
    metadataTitle: "Pesukoneen kuljetus | Pakuvie",
    metadataDescription:
      "Pesukoneen kuljetus nopeasti ja turvallisesti. Nouto ja toimitus joustavasti.",
    keywords: ["pesukoneen kuljetus", "kodinkonekuljetus", "pesukone siirto"],
    calculatorCategory: "kappaletavara",
    heroBackgroundImage: "/images/paku1.png",
  },
  "sohvan-kuljetus": {
    slug: "sohvan-kuljetus",
    navLabel: "Sohvan kuljetus",
    title: "Sohvan kuljetus",
    description: "Sohvan nouto ja toimitus vahingoittumatta perille asti.",
    valueProposition:
      "Kuljetamme sohvat liikkeistä, kodeista ja varastoista.",
    includes: [
      "Nouto yksityiseltä tai liikkeestä",
      "Suojaus ja varovainen kuormaus",
      "Toimitus sovitulle ajalle",
      "Mahdollisuus yhdistää useita kalusteita samaan kuljetukseen",
    ],
    pricingTitle: "Sohvakuljetuksen arvio",
    pricingDescription:
      serviceCategoryContentById.kappaletavara.cardDescription,
    metadataTitle: "Sohvan kuljetus | Pakuvie",
    metadataDescription:
      "Sohvan kuljetus turvallisesti ja täsmällisesti. Pyydä tarjous nopeasti Pakuvieilta.",
    keywords: ["sohvan kuljetus", "huonekalukuljetus", "sohvan siirto"],
    calculatorCategory: "kappaletavara",
    heroBackgroundImage: "/images/paku1.png",
  },
  "sangyn-kuljetus": {
    slug: "sangyn-kuljetus",
    navLabel: "Sängyn kuljetus",
    title: "Sängyn kuljetus",
    description: "Sängyn ja runkopaketin kuljetus sujuvasti uuteen kohteeseen.",
    valueProposition:
      "Siirrämme sängyt ja patjat kotiin, mökille tai varastoon.",
    includes: [
      "Nouto myymälästä tai yksityiseltä",
      "Huolellinen suojaus kuljetuksen ajaksi",
      "Toimitus sovittuna aikana",
      "Yhteensovitettu kuljetus muun irtaimiston kanssa",
    ],
    pricingTitle: "Sänkykuljetuksen hinnoittelu",
    pricingDescription:
      serviceCategoryContentById.kappaletavara.cardDescription,
    metadataTitle: "Sängyn kuljetus | Pakuvie",
    metadataDescription:
      "Sängyn kuljetus nopeasti ja turvallisesti. Nouto ja toimitus sovitusti.",
    keywords: ["sängyn kuljetus", "patjan kuljetus", "huonekalujen kuljetus"],
    calculatorCategory: "kappaletavara",
    heroBackgroundImage: "/images/paku1.png",
  },
  apuvalinekuljetus: {
    slug: "apuvalinekuljetus",
    navLabel: "Apuvälinekuljetus",
    title: "Apuvälinekuljetus",
    description:
      "Pakuvie kuljettaa apuvälineitä – pyörätuolit, rollaattorit, sähkömopot ja nostolaitteet – kotien, hoivakotien ja kotihoidon välillä.",
    valueProposition:
      "Kuljetamme apuvälineet yksityishenkilöille, omaisille, kotihoidolle, hoivakodeille ja vammaispalveluille.",
    includes: [
      "Nouto kotoa, hoivakodista tai varastosta",
      "Varovainen käsittely ja huolellinen suojaus kuljetuksen ajaksi",
      "Toimitus sovittuna aikana perille asti",
      "Pyörätuolit, rollaattorit, sähkömopot ja nostolaitteet",
    ],
    pricingTitle: "Apuvälinekuljetuksen hinnoittelu",
    pricingDescription:
      serviceCategoryContentById.kappaletavara.cardDescription,
    metadataTitle: "Apuvälinekuljetus | Pakuvie",
    metadataDescription:
      "Pakuvie kuljettaa apuvälineet — pyörätuolit, rollaattorit, sähkömopot — turvallisesti Riihimäellä, Hyvinkäällä, Järvenpäässä ja lähialueilla.",
    keywords: [
      "apuvälinekuljetus",
      "pyörätuolin kuljetus",
      "rollaattorin kuljetus",
      "sähkömopon kuljetus",
    ],
    calculatorCategory: "kappaletavara",
    heroBackgroundImage: "/images/paku2.png",
  },
  kierratys: {
    slug: "kierratys",
    navLabel: "Kierrätys",
    title: "Kierrätyspalvelut – noudamme ja kuljetamme puolestasi",
    description:
      "Tarvitsetko vanhojen huonekalujen, kodinkoneiden tai muun tarpeettoman tavaran poiskuljetusta? Pakuvie noutaa tavarat sovitusta osoitteesta ja kuljettaa ne asianmukaiseen kierrätykseen. Helppoa, nopeaa ja vaivatonta!",
    valueProposition:
      "Helppo tapa päästä eroon ylimääräisestä tavarasta vastuullisesti.",
    includes: [
      "Kodin tyhjennykset ja muuttosiivous tavarat",
      "Vintti-, kellari- ja varastotyhjennykset",
      "Sekajäte, puu, metalli, pahvi ja muu kierrätettävä jäte",
      "Isot ja painavat esineet, jotka eivät mahdu omaan autoon",
    ],
    pricingTitle: "Kierrätyspalvelun hinnasto",
    pricingDescription:
      "Hinnat ovat alkaen-hintoja, jotka koskevat tavanomaista noutoa lähialueelta.",
    metadataTitle: "Sohvan ja huonekalujen kierrätys | Pakuvie",
    metadataDescription:
      "Sohvan nouto, huonekalujen kierrätys ja kodinkoneiden poiskuljetus pääkaupunkiseudulla, Riihimäellä, Hyvinkäällä ja Hämeenlinnassa. Katso hinnasto ja pyydä tarjous.",
    keywords: [
      "Pakuvie kierrätyspalvelu",
      "sohvan kierrätys",
      "sohvan nouto",
      "huonekalujen kierrätys",
      "kodinkoneiden poiskuljetus",
      "kierrätyspalvelu pääkaupunkiseutu",
      "kierrätyskuljetus Riihimäki",
      "kierrätyspalvelu Hyvinkää",
      "tavaroiden poiskuljetus Hämeenlinna",
      "jätteiden poisto",
      "tavaran poisto",
      "vintin tyhjennys",
      "kellarin tyhjennys",
      "varaston tyhjennys",
    ],
    calculatorCategory: "projekti",
    heroBackgroundImage: "/images/paku1.png",
  },
  muutot: {
    slug: "muutot",
    navLabel: "Muutot",
    title: "Muuttopalvelut",
    description: "Joustavat muutot koteihin ja pienyrityksille. Myös kaksioiden muutot kahdella kantajalla, pakettiautolla ja peräkärryllä. Pienet muutot alkaen 269 € sis. ALV, sisältäen 40 km.",
    valueProposition:
      "Sinä keskityt uuteen kotiin – me hoidamme muuton.",
    includes: [
      "Nouto vanhasta osoitteesta",
      "Kalusteiden ja laatikoiden kuljetus",
      "Toimitus uuteen osoitteeseen",
      "Mahdollisuus lisäajoihin ja väliosoitteisiin",
    ],
    pricingTitle: "Muuttojen hinnoittelu",
    pricingDescription:
      serviceCategoryContentById.projekti.cardDescription,
    metadataTitle: "Muuttopalvelu | Pakuvie",
    metadataDescription:
      `Muutot ja kantoapu. ${apumiesPriceSummary()}. Pyydä tarjous muutosta.`,
    keywords: ["muuttopalvelu", "muutto", "muuttokuljetus", "kaksion muutto", "kantoapu"],
    calculatorCategory: "projekti",
    heroBackgroundImage: "/images/paku3.png",
  },
};

export const serviceNavigationOrder: ServiceSlug[] = [
  "pesukone-kuljetus",
  "sohvan-kuljetus",
  "sangyn-kuljetus",
  "apuvalinekuljetus",
  "kierratys",
  "muutot",
];

export const serviceNavigationLinks = serviceNavigationOrder.map((slug) => ({
  href: `/${slug}`,
  label: services[slug].navLabel,
  slug,
}));

export const serviceFooterLinks: Array<{
  href: string;
  label: string;
}> = serviceNavigationLinks.map(({ href, label }) => ({ href, label }));

// Kuukausisopimus on tarjouspyynnön oma palvelutyyppi (ei omaa palvelusivua),
// jotta /yritysasiakkaat-sivulta tulevat pyynnöt erottuvat kertakuljetuksista.
export const MONTHLY_CONTRACT_SERVICE_TYPE = "Kuukausisopimus";

export const quoteServiceOptions = [
  ...serviceNavigationOrder.map((slug) => services[slug].navLabel),
  MONTHLY_CONTRACT_SERVICE_TYPE,
  "Muu kuljetus",
];
