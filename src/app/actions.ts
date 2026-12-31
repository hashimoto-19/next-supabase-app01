"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

const TITLE_MAX_LENGTH = 200;
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function readTitle(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();

  if (!title) {
    throw new Error("タスク名を入力してください。");
  }

  if (title.length > TITLE_MAX_LENGTH) {
    throw new Error(`タスク名は${TITLE_MAX_LENGTH}文字以内にしてください。`);
  }

  return title;
}

function readId(formData: FormData) {
  const id = String(formData.get("id") ?? "");

  if (!UUID_PATTERN.test(id)) {
    throw new Error("タスクが見つかりません。");
  }

  return id;
}

async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function createTask(formData: FormData) {
  const user = await requireUser();
  const title = readTitle(formData);
  const supabase = await createClient();
  const { error } = await supabase
    .from("tasks")
    .insert({ title, user_id: user.id });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/");
}

export async function toggleTask(formData: FormData) {
  const user = await requireUser();
  const id = readId(formData);
  const isDone = formData.get("is_done") === "true";
  const supabase = await createClient();
  const { error } = await supabase
    .from("tasks")
    .update({ is_done: !isDone })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/");
}

export async function deleteTask(formData: FormData) {
  const user = await requireUser();
  const id = readId(formData);
  const supabase = await createClient();
  const { error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/");
}
