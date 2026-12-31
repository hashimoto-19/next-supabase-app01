# next-supabase-app01

日常のタスクを管理する簡易アプリ。Next.js と Supabase で作っています。ログインした人は、自分のタスクだけを見られます。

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

4. Supabase の SQL Editor で SQL を実行する
   - まだ `tasks` テーブルがない場合: `supabase/schema.sql`
   - すでにテーブルがある場合: `supabase/auth-migration.sql`

5. Authentication の設定
   - Email ログインは初期状態で使える
   - Google ログインを使う場合は、Authentication → Providers で Google を有効にする
   - Authentication → URL Configuration の Redirect URLs に `http://localhost:3000/auth/callback` を追加する

6. 起動して <http://localhost:3000> を開く

   ```bash
   npm run dev
   ```

## できること

- メール、または Google でログインする
- 自分のタスクを追加する
- 完了 / 未完了を切り替える
- タスクを削除する
- 内容を Supabase の `tasks` テーブルに保存する

## Supabase の使い方

- ブラウザで動く部品: `src/lib/supabase/client.ts` の `createClient()`
- サーバー側: `src/lib/supabase/server.ts` の `await createClient()`

## 注意

- `.env.local` と secret / service_role キーは GitHub に上げない
- Publishable key はブラウザから見えるため、テーブルには必ず RLS（行ごとのアクセス制限）を設定する
- `tasks` はログインした本人の行だけ読み書きできる
