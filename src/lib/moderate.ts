"use server";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function moderate(form: FormData) {
  const user = await getSessionUser();
  if (!user?.isAdmin) return;
  const id = String(form.get("id") ?? "");
  const action = String(form.get("action") ?? "");
  if (!id) return;
  if (action === "approve") await query("UPDATE exhibits SET status = 'published' WHERE id = ? AND status = 'pending'", [id]);
  if (action === "reject") await query("UPDATE exhibits SET status = 'rejected' WHERE id = ? AND status = 'pending'", [id]);
  revalidatePath("/curator");
  revalidatePath("/");
}

