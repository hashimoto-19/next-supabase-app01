import { logout } from "@/app/auth-actions";
import { TaskBoard } from "@/app/task-board";
import { getCurrentUser } from "@/lib/auth";
import { getTasks } from "@/lib/tasks";

export default async function Page() {
  const [user, result] = await Promise.all([getCurrentUser(), getTasks()]);

  return (
    <div className="flex flex-1 justify-center bg-zinc-50 px-4 py-12 dark:bg-black">
      <main className="flex w-full max-w-xl flex-col gap-8">
        <header className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                今日のタスク
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400">
                やることを追加して、終わったらチェックします。内容はデータベースに保存されます。
              </p>
            </div>
            {user ? (
              <form action={logout}>
                <button
                  type="submit"
                  className="text-sm text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50"
                >
                  ログアウト
                </button>
              </form>
            ) : null}
          </div>
          {user?.email ? (
            <p className="text-sm text-zinc-500">{user.email}</p>
          ) : null}
        </header>

        {result.status === "missing-env" ? <SetupEnv /> : null}
        {result.status === "error" ? <SetupTable message={result.message} /> : null}
        {result.status === "ok" ? <TaskBoard tasks={result.tasks} /> : null}
      </main>
    </div>
  );
}

function SetupEnv() {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-7 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
      <h2 className="mb-2 text-base font-medium text-zinc-950 dark:text-zinc-50">
        Supabase の接続情報がまだありません
      </h2>
      <ol className="list-decimal space-y-1 pl-5">
        <li>
          <code>.env.example</code> を <code>.env.local</code> にコピーする
        </li>
        <li>Project URL と Publishable key を入れる</li>
        <li>
          開発サーバーを再起動する（<code>npm run dev</code>）
        </li>
      </ol>
    </section>
  );
}

function SetupTable({ message }: { message: string }) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-7 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
      <h2 className="mb-2 text-base font-medium text-zinc-950 dark:text-zinc-50">
        タスクを読み込めませんでした
      </h2>
      <p className="mb-3">
        Supabase の SQL Editor で <code>supabase/auth-migration.sql</code>{" "}
        を実行してください。まだテーブルがない場合は{" "}
        <code>supabase/schema.sql</code> を実行します。
      </p>
      <p className="rounded-lg bg-zinc-100 px-3 py-2 font-mono text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
        {message}
      </p>
    </section>
  );
}
