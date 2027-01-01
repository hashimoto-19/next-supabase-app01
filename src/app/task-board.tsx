"use client";

import { useOptimistic, useRef } from "react";
import { useFormStatus } from "react-dom";

import { createTask, deleteTask, toggleTask } from "@/app/actions";

type TaskItem = {
  id: string;
  title: string;
  is_done: boolean;
  pending?: boolean;
};

type OptimisticAction =
  | { type: "add"; task: TaskItem }
  | { type: "toggle"; id: string }
  | { type: "delete"; id: string };

function applyOptimisticTasks(tasks: TaskItem[], action: OptimisticAction) {
  switch (action.type) {
    case "add":
      return [action.task, ...tasks];
    case "toggle":
      return tasks.map((task) =>
        task.id === action.id ? { ...task, is_done: !task.is_done } : task,
      );
    case "delete":
      return tasks.filter((task) => task.id !== action.id);
  }
}

export function TaskBoard({ tasks }: { tasks: TaskItem[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [optimisticTasks, addOptimisticTask] = useOptimistic(
    tasks,
    applyOptimisticTasks,
  );
  const remaining = optimisticTasks.filter((task) => !task.is_done).length;

  async function createAction(formData: FormData) {
    const title = String(formData.get("title") ?? "").trim();

    if (!title) {
      return;
    }

    addOptimisticTask({
      type: "add",
      task: {
        id: `temp-${crypto.randomUUID()}`,
        title,
        is_done: false,
        pending: true,
      },
    });
    formRef.current?.reset();
    await createTask(formData);
  }

  async function toggleAction(formData: FormData) {
    const id = String(formData.get("id") ?? "");
    addOptimisticTask({ type: "toggle", id });
    await toggleTask(formData);
  }

  async function deleteAction(formData: FormData) {
    const id = String(formData.get("id") ?? "");
    addOptimisticTask({ type: "delete", id });
    await deleteTask(formData);
  }

  return (
    <>
      <form ref={formRef} action={createAction} className="flex gap-2">
        <input
          type="text"
          name="title"
          required
          maxLength={200}
          placeholder="例: 牛乳を買う"
          className="h-12 flex-1 rounded-xl border border-zinc-200 bg-white px-4 text-zinc-950 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
        />
        <SubmitButton
          idleLabel="追加"
          pendingLabel="追加中"
          className="h-12 rounded-xl bg-zinc-950 px-5 font-medium text-white disabled:cursor-wait disabled:opacity-70 dark:bg-zinc-50 dark:text-zinc-950"
        />
      </form>

      <section className="flex flex-col gap-3">
        <p className="text-sm text-zinc-500">
          未完了 {remaining} 件 / 全部 {optimisticTasks.length} 件
        </p>

        {optimisticTasks.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-300 px-4 py-8 text-center text-zinc-500 dark:border-zinc-700">
            まだタスクはありません。
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {optimisticTasks.map((task) => (
              <li
                key={task.id}
                className={`flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950 ${
                  task.pending ? "opacity-70" : ""
                }`}
              >
                <form action={toggleAction}>
                  <input type="hidden" name="id" value={task.id} />
                  <input
                    type="hidden"
                    name="is_done"
                    value={String(task.is_done)}
                  />
                  <button
                    type="submit"
                    disabled={Boolean(task.pending)}
                    aria-label={task.is_done ? "未完了に戻す" : "完了にする"}
                    className={`flex h-6 w-6 items-center justify-center rounded-full border disabled:cursor-wait ${
                      task.is_done
                        ? "border-zinc-950 bg-zinc-950 text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950"
                        : "border-zinc-300 dark:border-zinc-600"
                    }`}
                  >
                    {task.is_done ? "✓" : ""}
                  </button>
                </form>

                <span
                  className={`flex-1 ${
                    task.is_done
                      ? "text-zinc-400 line-through"
                      : "text-zinc-950 dark:text-zinc-50"
                  }`}
                >
                  {task.title}
                </span>

                <form action={deleteAction}>
                  <input type="hidden" name="id" value={task.id} />
                  <SubmitButton
                    idleLabel="削除"
                    pendingLabel="削除中"
                    disabled={Boolean(task.pending)}
                    className="rounded-lg px-2 py-1 text-sm text-zinc-500 hover:text-zinc-950 disabled:cursor-wait disabled:opacity-70 dark:hover:text-zinc-50"
                  />
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

function SubmitButton({
  idleLabel,
  pendingLabel,
  className,
  disabled = false,
}: {
  idleLabel: string;
  pendingLabel: string;
  className: string;
  disabled?: boolean;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={disabled || pending}
      className={className}
    >
      {pending ? pendingLabel : idleLabel}
    </button>
  );
}
