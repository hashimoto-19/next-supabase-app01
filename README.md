# next-supabase-app01

日常のタスクを管理する簡易アプリ。Next.js と Supabase で作っています。ログインした人は、自分のタスクだけを見られます。画面上部には、今の日本時間と滋賀県の天気も出します。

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
   - Authentication → URL Configuration の Redirect URLs に `http://localhost:3000/auth/callback` を追加する

6. Google アナリティクスを使う場合は、測定 ID を `.env.local` の `NEXT_PUBLIC_GA_MEASUREMENT_ID` に入れる。ID は `G-` から始まる。未設定なら計測しない

7. 起動して <http://localhost:3000> を開く

   ```bash
   npm run dev
   ```

## できること

- メールアドレスでログインする
- 自分のタスクを追加する
- 完了 / 未完了を切り替える
- タスクを削除する
- 内容を Supabase の `tasks` テーブルに保存する
- 画面上部に今の日本時間を表示する
- 画面上部に滋賀県（大津）の天気と、今日・明日・明後日の予報をアイコンで表示する
- Google アナリティクスでページの閲覧を計測する（測定 ID を設定した場合）

## ヘッダーの時間と天気

- 日本時間は `src/app/japan-clock.tsx` で、1秒ごとに更新する
- 天気は [Open-Meteo](https://open-meteo.com/) の予報 API から取る。APIキーは不要
- 取得処理は `src/lib/weather.ts`。大津の位置（緯度 35.0045、経度 135.8686）を指定している
- 表示は `src/app/header-status.tsx`。天気アイコンは `src/app/weather-icon.tsx`
- 同じ天気の問い合わせを何度もしないように、結果は約30分キャッシュする
- 天気が取れないときは「天気を取得できませんでした」と出す

## Supabase の使い方

- ブラウザで動く部品: `src/lib/supabase/client.ts` の `createClient()`
- サーバー側: `src/lib/supabase/server.ts` の `await createClient()`

## 注意

- `.env.local` と secret / service_role キーは GitHub に上げない
- Publishable key はブラウザから見えるため、テーブルには必ず RLS（行ごとのアクセス制限）を設定する
- `tasks` はログインした本人の行だけ読み書きできる
