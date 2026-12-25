export type Product = { slug: string; name: string; brand: string; niche: string; specs: string; verdict: string; image: string; asin: string };
export type Reel = { id: number; title: string; url: string; products: string[] };
export type Channel = { name: string; pageId: string; token: string };
export type Data = { products: Product[]; reels: Reel[]; channels: Channel[]; youtubeKey: string };

export const NICHES = ["Skincare & Hair Tech","Designer Fragrances","Luxury Espresso & Kitchen","Wellness & Recovery","VIP Travel","Audiophile & Smart Tech","Architectural Decor","Smart Fitness","Watches & Jewelry Cases","Elite Gifts","Luxury Pet Tech","Smart Nursery","Fine Dining"];

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Starter picks, one per niche. Verdicts are placeholders: rewrite them in your own voice.
const rows: [string, string, string, string][] = [
  ["Dyson","Airwrap Multi-Styler","Air styling, multiple attachments","Salon shape with less heat."],
  ["Maison Francis Kurkdjian","Baccarat Rouge 540","Eau de parfum, amber floral","A signature that announces itself."],
  ["Breville","Barista Express","Built-in grinder, steam wand","The café ritual, at home."],
  ["Therabody","Theragun PRO","Percussive therapy, adjustable arm","Recovery for serious training."],
  ["Rimowa","Original Cabin","Aluminium shell, four wheels","Luggage that ages beautifully."],
  ["Bowers & Wilkins","Px8 Headphones","Wireless, noise cancelling","Rich sound, richer materials."],
  ["Artemide","Tolomeo Table Lamp","Aluminium, adjustable arm","A design classic that works hard."],
  ["Oura","Oura Ring","Sleep and activity tracking","Quiet data, no screen."],
  ["Wolf","Watch Winder","Programmable rotation","Keeps automatics ready to wear."],
  ["Montblanc","Meisterstück Pen","Resin barrel, gilded trim","The gift that signs things."],
  ["Petkit","Self-Cleaning Litter Box","App control, automated cleaning","Less chore, more cat."],
  ["Owlet","Dream Sock","Infant sleep monitoring","Extra insight, not a substitute for safe sleep."],
  ["Riedel","Crystal Decanter","Hand-finished crystal","Makes Tuesday feel like an occasion."],
];
const products: Product[] = rows.map(([brand, name, specs, verdict], i) => ({ slug: slugify(`${brand} ${name}`), brand, name, specs, verdict, niche: NICHES[i], image: "", asin: "" }));

export const SEED: Data = {
  products,
  reels: Array.from({ length: 10 }, (_, i) => ({ id: i + 1, title: `Reel ${i + 1}`, url: "", products: [products[i].slug, products[(i + 3) % 13].slug] })),
  channels: [{ name: "Channel 1", pageId: "", token: "" }, { name: "Channel 2", pageId: "", token: "" }],
  youtubeKey: "",
};
