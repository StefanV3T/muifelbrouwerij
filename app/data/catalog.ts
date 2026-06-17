export interface Product {
  key: string;
  title: string;
  type: string;
  abv?: string;
  price: number;
  tone: "sage" | "dark" | "glass";
  badge?: string;
  cat: string;
  img?: string;
  blurb: string;
}

export const catalog: Product[] = [
  // Recente releases
  { key: "Summertime Fruity Sour", title: "Summertime Fruity Sour", type: "Fruity Sour", abv: "4,5%", price: 3.79, tone: "sage", badge: "Nieuw", cat: "Recente release", blurb: "Fris-fruitige zomersour met een zachte zuurgraad. Volop rood fruit, laag in alcohol en eindeloos drinkbaar op een terras." },
  { key: "Vatgerijpt #22 Nondeju", title: "Vatgerijpt #22 Nondeju Grand Cru", type: "Barrel Aged · Martinique Rum", abv: "11%", price: 7.95, tone: "sage", badge: "Vatgerijpt", cat: "Vatgerijpt serie", blurb: "Onze Nondeju Grand Cru, maandenlang gerijpt op vaten van Martinique-rum. Warm, complex en vol karamel en eikenhout." },
  { key: "Zuster Agatha Whisky Infused 2026", title: "Zuster Agatha Whisky Infused 2026", type: "Quadrupel · Infused", abv: "10%", price: 3.99, tone: "sage", badge: "Nieuw", cat: "Special", blurb: "De klassieke Zuster Agatha quadrupel, verrijkt met whisky. Rond, krachtig en met een rokerige finish." },
  { key: "I Spy Double Rye", title: "I Spy Double Rye", type: "Rogge Dubbelbock · 8%", abv: "8%", price: 3.49, tone: "sage", badge: "Beste Bier van NL 2026", cat: "Award winner", img: "/assets/img/i-spy-double-rye.png", blurb: "Uitgeroepen tot Beste Bier van Nederland 2026. Een diepe, moutige dubbelbock met rogge die kruidigheid en een fluweelzachte body geeft." },

  // Core range
  { key: "Zuster Agatha", title: "Zuster Agatha", type: "Quadrupel · 10%", abv: "10%", price: 3.19, tone: "sage", badge: "Brabants lekkerste", cat: "Core range", img: "/assets/img/zuster-agatha.png", blurb: "Onze vlaggenschip-quadrupel. Vol, donker en gebalanceerd met tonen van gedroogd fruit, karamel en een lange warme afdronk." },
  { key: "d'n Ossekop", title: "d'n Ossekop", type: "Blond · 6,5%", abv: "6,5%", price: 2.79, tone: "sage", cat: "Core range", blurb: "Een toegankelijk blond met een stevige body en fijne bittertjes. Het Osse bier voor elke dag." },
  { key: "Broeder Everardus", title: "Broeder Everardus", type: "Tripel · 8,5%", abv: "8,5%", price: 2.99, tone: "sage", cat: "Core range", blurb: "Goudblonde tripel met een verleidelijk hoog alcoholpercentage, fruitige esters en een droog-kruidige finish." },
  { key: "1357 Dubbel", title: "1357 Dubbel", type: "Dubbel · 7%", abv: "7%", price: 2.99, tone: "sage", cat: "Core range", blurb: "Robijnrode dubbel met tonen van rozijn, karamel en een vleugje chocolade. Genoemd naar het stichtingsjaar van Oss." },
  { key: "Dr Hop IPA", title: "Dr Hop IPA", type: "IPA · 6%", abv: "6%", price: 2.99, tone: "sage", cat: "Core range", blurb: "Sappige IPA met een flinke dosis hop. Citrus, tropisch fruit en een aangename bitterheid." },
  { key: "Nondeju Grand Cru", title: "Nondeju Grand Cru", type: "Blond grand cru", abv: "8,5%", price: 3.19, tone: "sage", badge: "Brabants lekkerste 2025", cat: "Core range", blurb: "Onze meest gelauwerde blond. Verfijnd, vol en met een elegante kruidigheid die bij elke slok terugkomt." },
  { key: "Careless Sipping", title: "Careless Sipping", type: "Alcoholarm", abv: "0,5%", price: 2.59, tone: "sage", cat: "Core range", blurb: "Alcoholarm bier met de volle smaak van een echte Muifel. Onbezorgd doordrinken, ook doordeweeks." },

  // Pakketten
  { key: "Award Winners 12-pack", title: "Muifel's Award Winners 12-pack", type: "12 × prijswinnaars", price: 42.47, tone: "dark", badge: "12-pack", cat: "Pakket", blurb: "Twaalf van onze meest bekroonde bieren in één pakket. De ideale kennismaking met de top van Muifel." },
  { key: "Muifel 6-pack", title: "Muifel 6-pack", type: "6 × core range", price: 17.54, tone: "dark", cat: "Pakket", blurb: "Zes vaste favorieten uit de core range. Perfect om te proeven of cadeau te doen." },
  { key: "Muifel Specials 12-pack", title: "Muifel Specials 12-pack", type: "12 × specials", price: 40.78, tone: "dark", cat: "Pakket", blurb: "Twaalf bijzondere specials en eenmalige brouwsels. Steeds weer een verrassing." },
];

export function fmt(price: number): string {
  return "€ " + price.toFixed(2).replace(".", ",");
}

export function getCatalogMap(): Record<string, Product> {
  return Object.fromEntries(catalog.map((p) => [p.key, p]));
}
