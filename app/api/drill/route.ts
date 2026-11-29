import { db } from "@/lib/db";
import { fitNewest } from "@/lib/items";

// Vercel refuses answers over 4.5 MB; a locked copy is about 4/3 of its size as text, so 2.5 MB of copies stays well under.
const LOOT_BYTES = 2.5 * 1024 * 1024;

// The Thief's loot for the Drill (AC-7.1, D-19): the newest stored locked copies that fit in one answer, whole, with when
// they were stored, and how many the store holds. No title, names or readers: this page is public.
// ponytail: reads every copy from the database to pick; page it in SQL if the store grows large.
export async function GET() {
  const { data, error } = await db().from("items").select("id, size, envelope, date:created_at").order("created_at", { ascending: false });
  if (error) throw error;
  const keep = new Set(fitNewest(data, LOOT_BYTES));
  const copies = data.filter((c) => keep.has(c.id)).reverse().map(({ id, envelope, date }) => ({ id, envelope, date }));
  return Response.json({ copies, total: data.length }, { headers: { "cache-control": "no-store" } });
}
