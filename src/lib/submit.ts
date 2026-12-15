"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { getSessionUser, newId, rateLimit } from "@/lib/auth";
import { HALLS } from "@/lib/seed";

function slugify(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").slice(0, 60) || "exhibit";
}

export async function submitExhibit(form: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/signin?next=/submit");
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const title = get("title"), maker = get("maker"), category = get("category") || "Software";
  const year = Number(get("year"));
  const hall = get("hall");
  const tagline = get("tagline"), description = get("description"), significance = get("significance");
  const link = get("link");
  const fail = (msg: string) => redirect("/submit?error=" + encodeURIComponent(msg));

  if (title.length < 2 || title.length > 80) fail("Please give the exhibit a name (2–80 characters).");
  if (!Number.isInteger(year) || year < 1950 || year > 2010) fail("Please give a year between 1950 and 2010.");
  if (!HALLS.some((h) => h.id === hall)) fail("Please choose a hall.");
  if (tagline.length < 5 || tagline.length > 160) fail("Please add a short tagline (5–160 characters).");
  if (description.length < 20 || description.length > 1500) fail("Please describe the exhibit (20–1500 characters).");
  if (significance.length > 1000) fail("The 'why it mattered' text is too long.");
  let links: { label: string; url: string }[] = [];
  if (link) {
    try {
      const u = new URL(link);
      if (!/^https?:$/.test(u.protocol)) throw new Error();
      links = [{ label: "Visit " + u.hostname.replace(/^www\./, ""), url: u.toString() }];
    } catch { fail("The link must be a full http(s) address."); }
  }
  if (!(await rateLimit("submit:" + user.id, 5, 3600_000))) fail("You have sent several suggestions recently. Please try again later.");

  let slug = slugify(title);
  const clash = await query("SELECT 1 FROM exhibits WHERE slug = ? OR lower(title) = lower(?)", [slug, title]);
  if (clash.rows.length) {
    const same = await query("SELECT status FROM exhibits WHERE lower(title) = lower(?)", [title]);
    if (same.rows.length) fail("An exhibit with this name already exists or is awaiting review.");
    slug = slug + "-" + Math.random().toString(36).slice(2, 6);
  }
  await query(
    "INSERT INTO exhibits (id, slug, title, year, hall, category, maker, tagline, description, significance, links, visual, status, submitted_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'generic', 'pending', ?)",
    [newId(), slug, title, year, hall, category.slice(0, 40), maker.slice(0, 80) || null, tagline, description, significance || "Suggested by a visitor.", JSON.stringify(links), user.id],
  );
  revalidatePath("/collection");
  redirect("/submit?sent=1");
}

