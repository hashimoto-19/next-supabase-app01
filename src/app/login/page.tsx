import { login, signInWithGoogle, signup } from "@/app/auth-actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const params = await searchParams;
  const errorMessage =
    params.error === "auth"
      ? "ログインの途中でエラーが起きました。もう一度試してください。"
      : params.error;
  const confirmMessage =
    params.message === "confirm"
      ? "確認メールを送りました。メール内のリンクを開いてからログインしてください。"
      : null;

  return (
    <div className="flex flex-1 justify-center bg-zinc-50 px-4 py-12 dark:bg-black">
      <main className="flex w-full max-w-md flex-col gap-6">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            ログイン
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            自分のタスクだけを見るために、メールか Google でログインします。
          </p>
        </header>

        {errorMessage ? (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
            {errorMessage}
          </p>
        ) : null}

        {confirmMessage ? (
          <p className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
            {confirmMessage}
          </p>
        ) : null}

        <form className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <label className="flex flex-col gap-1 text-sm text-zinc-700 dark:text-zinc-300">
            メールアドレス
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              className="h-12 rounded-xl border border-zinc-200 bg-white px-4 text-zinc-950 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-black dark:text-zinc-50"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm text-zinc-700 dark:text-zinc-300">
            パスワード
            <input
              type="password"
              name="password"
              required
              minLength={6}
              autoComplete="current-password"
              className="h-12 rounded-xl border border-zinc-200 bg-white px-4 text-zinc-950 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-black dark:text-zinc-50"
            />
          </label>
          <div className="mt-2 flex gap-2">
            <button
              formAction={login}
              className="h-12 flex-1 rounded-xl bg-zinc-950 font-medium text-white dark:bg-zinc-50 dark:text-zinc-950"
            >
              ログイン
            </button>
            <button
              formAction={signup}
              className="h-12 flex-1 rounded-xl border border-zinc-200 font-medium text-zinc-950 dark:border-zinc-700 dark:text-zinc-50"
            >
              新規登録
            </button>
          </div>
        </form>

        <form action={signInWithGoogle}>
          <button
            type="submit"
            className="h-12 w-full rounded-xl border border-zinc-200 bg-white font-medium text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
          >
            Google でログイン
          </button>
        </form>
      </main>
    </div>
  );
}
