import { createSupabaseClient } from "@/lib/supabase/client";
import type { PostDetail, PostListItem } from "@/lib/types/post";

const POST_LIST_COLUMNS = "id, title, created_at";
const POST_DETAIL_COLUMNS = "id, title, content, created_at";

/** Supabase posts 테이블에서 목록용 게시글을 최신순으로 조회합니다. */
export async function getPostListItems(): Promise<PostListItem[]> {
  const supabaseClient = createSupabaseClient();

  const { data, error } = await supabaseClient
    .from("posts")
    .select(POST_LIST_COLUMNS)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

/** Supabase posts 테이블에서 id로 상세 게시글을 조회합니다. */
export async function getPostDetailById(
  postId: string,
): Promise<PostDetail | null> {
  const supabaseClient = createSupabaseClient();

  const { data, error } = await supabaseClient
    .from("posts")
    .select(POST_DETAIL_COLUMNS)
    .eq("id", postId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
