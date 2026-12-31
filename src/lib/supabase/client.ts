import { createBrowserClient } from "@supabase/ssr";

import { getSupabaseEnv } from "./env";

/** ブラウザで動く部品（"use client"）から使う。 */
export function createClient() {
  const { url, publishableKey } = getSupabaseEnv();

  return createBrowserClient(url, publishableKey);
}
