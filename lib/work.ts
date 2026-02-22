import { getSupabase, isSupabaseConfigured } from "./supabase/server";

export interface WorkItem {
  id: string;
  title: string;
  youtube_url: string;
  client_meta: string;
  sort_order: number;
}

const fallbackWork: WorkItem[] = [
  {
    id: "1",
    title: "Starbucks Rave",
    youtube_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    client_meta: "Starbucks",
    sort_order: 0,
  },
  {
    id: "2",
    title: "Fila",
    youtube_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    client_meta: "FILA",
    sort_order: 1,
  },
  {
    id: "3",
    title: "Prime",
    youtube_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    client_meta: "Prime",
    sort_order: 2,
  },
];

export async function getWorkItems(): Promise<WorkItem[]> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabase()!;
    const { data, error } = await supabase
      .from("work")
      .select("id, title, youtube_url, client_meta, sort_order")
      .order("sort_order", { ascending: true });
    if (!error && data && data.length > 0) {
      return data as WorkItem[];
    }
  }
  return fallbackWork;
}
