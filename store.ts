import { SEED, type Data } from "./data";
const url = process.env.KV_REST_API_URL, token = process.env.KV_REST_API_TOKEN;

async function redis(cmd: string[]) {
  const r = await fetch(url!, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(cmd), cache: "no-store" });
  if (!r.ok) throw new Error(`Storage error ${r.status}`);
  return (await r.json()).result as string | null;
}
export async function load(): Promise<Data> {
  if (!url || !token) return structuredClone(SEED);
  const s = await redis(["GET", "aizeens"]);
  return s ? (JSON.parse(s) as Data) : structuredClone(SEED);
}
export async function save(d: Data) {
  if (!url || !token) throw new Error("Add KV_REST_API_URL and KV_REST_API_TOKEN to save changes.");
  await redis(["SET", "aizeens", JSON.stringify(d)]);
}
