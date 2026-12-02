// Display-only starting prices, including VAT. These do not drive the calculator.
export const recyclingPriceList = [
  { id: "sofa2", price: 99, icon: "sofa" },
  { id: "sofa3", price: 119, icon: "sofa" },
  { id: "sofapair", price: 169, icon: "sofa" },
  { id: "armchair", price: 89, icon: "armchair" },
  { id: "bed", price: 99, icon: "bed" },
  { id: "appliance", price: 89, icon: "appliance" },
  { id: "bicycles", price: 79, icon: "bicycle" },
  { id: "waste", price: 119, icon: "waste" },
] as const;

export const recyclingFacilities = [
  { id: "kiertokapula", href: "https://kiertokapulayrityspalvelut.fi/hinnasto/" },
  { id: "hsy", href: "https://www.hsy.fi/jatteet-ja-kierratys/" },
] as const;
