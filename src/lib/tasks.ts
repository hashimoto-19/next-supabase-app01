import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";

export type Task = {
  id: string;
  title: string;
  is_done: boolean;
  created_at: string;
};

export type TasksResult =
  | { status: "missing-env"; tasks: [] }
  | { status: "unauthenticated"; tasks: [] }
  | { status: "error"; tasks: []; message: string }
  | { status: "ok"; tasks: Task[] };

export async function getTasks(): Promise<TasksResult> {
  if (!hasSupabaseEnv()) {
    return { status: "missing-env", tasks: [] };
  }

  const user = await getCurrentUser();
  if (!user) {
    return { status: "unauthenticated", tasks: [] };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tasks")
    .select("id, title, is_done, created_at")
    .order("is_done", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    return { status: "error", tasks: [], message: error.message };
  }

  return { status: "ok", tasks: data ?? [] };
}
