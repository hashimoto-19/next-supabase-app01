// NEXT_PUBLIC_ の値はビルド時に埋め込まれるため、変数名を直接書いて参照する。
export function hasSupabaseEnv() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}

export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    throw new Error(
      "Supabase の接続情報がありません。.env.example を .env.local にコピーして値を入れてください。",
    );
  }

  return { url, publishableKey };
}
