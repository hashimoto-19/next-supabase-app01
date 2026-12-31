"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

function readEmail(formData: FormData) {
  return String(formData.get("email") ?? "").trim();
}

function readPassword(formData: FormData) {
  return String(formData.get("password") ?? "");
}

function loginError(message: string): never {
  redirect(`/login?error=${encodeURIComponent(message)}`);
}

async function getOrigin() {
  const headerStore = await headers();
  const origin = headerStore.get("origin");

  if (origin) {
    return origin;
  }

  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  const protocol = headerStore.get("x-forwarded-proto") ?? "http";
  return `${protocol}://${host}`;
}

export async function login(formData: FormData) {
  const email = readEmail(formData);
  const password = readPassword(formData);

  if (!email || !password) {
    loginError("メールアドレスとパスワードを入力してください。");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    loginError("ログインできませんでした。メールアドレスとパスワードを確認してください。");
  }

  redirect("/");
}

export async function signup(formData: FormData) {
  const email = readEmail(formData);
  const password = readPassword(formData);

  if (!email || !password) {
    loginError("メールアドレスとパスワードを入力してください。");
  }

  if (password.length < 6) {
    loginError("パスワードは6文字以上にしてください。");
  }

  const supabase = await createClient();
  const origin = await getOrigin();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
    },
  });

  if (error) {
    loginError(error.message);
  }

  if (!data.session) {
    redirect("/login?message=confirm");
  }

  redirect("/");
}

export async function signInWithGoogle() {
  const supabase = await createClient();
  const origin = await getOrigin();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/auth/callback`,
    },
  });

  if (error || !data.url) {
    loginError("Google ログインを開始できませんでした。");
  }

  redirect(data.url);
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
