# next-supabase-app01

Next.js と Supabase で作るアプリ。

## 準備

1. パッケージを入れる

   ```bash
   npm install
   ```

2. [Supabase](https://supabase.com/dashboard) でプロジェクトを作り、Project URL と Publishable key を確認する

3. 環境変数のファイルを作り、2 の値を入れる

   ```bash
   cp .env.example .env.local
   ```

4. 起動して <http://localhost:3000> を開く

   ```bash
   npm run dev
   ```

## Supabase の使い方

- ブラウザで動く部品: `src/lib/supabase/client.ts` の `createClient()`
- サーバー側: `src/lib/supabase/server.ts` の `await createClient()`

## 注意

- `.env.local` と secret / service_role キーは GitHub に上げない
- Publishable key はブラウザから見えるため、テーブルには必ず RLS（行ごとのアクセス制限）を設定する
